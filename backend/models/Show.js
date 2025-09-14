const { query, transaction } = require('../config/database');

class Show {
  constructor(data) {
    this.id = data.id;
    this.movie_id = data.movie_id;
    this.screen_id = data.screen_id;
    this.show_date = data.show_date;
    this.show_time = data.show_time;
    this.price = data.price;
    this.status = data.status;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
  }

  // Find show by ID
  static async findById(id) {
    const result = await query(`
      SELECT 
        s.*,
        m.title as movie_title,
        m.duration as movie_duration,
        m.genre as movie_genre,
        scr.name as screen_name,
        scr.rows,
        scr.columns,
        scr.total_seats,
        c.name as cinema_name,
        c.location as cinema_location
      FROM shows s
      JOIN movies m ON s.movie_id = m.id
      JOIN screens scr ON s.screen_id = scr.id
      JOIN cinemas c ON scr.cinema_id = c.id
      WHERE s.id = $1
    `, [id]);
    
    return result.rows.length > 0 ? result.rows[0] : null;
  }

  // Create new show
  static async create(showData) {
    const { movie_id, screen_id, show_date, show_time, price } = showData;
    const result = await query(
      'INSERT INTO shows (movie_id, screen_id, show_date, show_time, price) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [movie_id, screen_id, show_date, show_time, price]
    );
    return new Show(result.rows[0]);
  }

  // Get seat layout with booking status
  async getSeatLayout() {
    const show = await Show.findById(this.id);
    if (!show) return null;

    // Get all booked seats for this show
    const bookedResult = await query(`
      SELECT seats FROM bookings 
      WHERE show_id = $1 AND booking_status = 'confirmed'
    `, [this.id]);

    // Get currently blocked seats
    const blockedResult = await query(`
      SELECT seats FROM blocked_seats 
      WHERE show_id = $1 AND expires_at > NOW()
    `, [this.id]);

    // Combine all booked seats
    const bookedSeats = [];
    bookedResult.rows.forEach(row => {
      if (row.seats && Array.isArray(row.seats)) {
        bookedSeats.push(...row.seats);
      }
    });

    // Combine all blocked seats
    const blockedSeats = [];
    blockedResult.rows.forEach(row => {
      if (row.seats && Array.isArray(row.seats)) {
        blockedSeats.push(...row.seats);
      }
    });

    // Create seat layout
    const seatLayout = [];
    for (let row = 1; row <= show.rows; row++) {
      const seatRow = [];
      for (let col = 1; col <= show.columns; col++) {
        const seat = { row, col };
        const seatKey = `${row}-${col}`;
        
        // Check if seat is booked
        const isBooked = bookedSeats.some(bookedSeat => 
          bookedSeat.row === row && bookedSeat.col === col
        );
        
        // Check if seat is blocked
        const isBlocked = blockedSeats.some(blockedSeat => 
          blockedSeat.row === row && blockedSeat.col === col
        );

        seatRow.push({
          ...seat,
          status: isBooked ? 'booked' : isBlocked ? 'blocked' : 'available',
          seatKey
        });
      }
      seatLayout.push(seatRow);
    }

    return {
      show: show,
      seatLayout: seatLayout,
      totalSeats: show.total_seats,
      bookedSeats: bookedSeats.length,
      availableSeats: show.total_seats - bookedSeats.length
    };
  }

  // Block seats temporarily
  static async blockSeats(showId, seats, userSession, blockDurationMinutes = 10) {
    return await transaction(async (client) => {
      // First, check if any of these seats are already booked or blocked
      const existingBookings = await client.query(`
        SELECT seats FROM bookings 
        WHERE show_id = $1 AND booking_status = 'confirmed'
      `, [showId]);

      const existingBlocks = await client.query(`
        SELECT seats FROM blocked_seats 
        WHERE show_id = $1 AND expires_at > NOW()
      `, [showId]);

      const bookedSeats = [];
      existingBookings.rows.forEach(row => {
        if (row.seats && Array.isArray(row.seats)) {
          bookedSeats.push(...row.seats);
        }
      });

      const blockedSeats = [];
      existingBlocks.rows.forEach(row => {
        if (row.seats && Array.isArray(row.seats)) {
          blockedSeats.push(...row.seats);
        }
      });

      // Check for conflicts
      for (const seat of seats) {
        const isBooked = bookedSeats.some(bookedSeat => 
          bookedSeat.row === seat.row && bookedSeat.col === seat.col
        );
        
        const isBlocked = blockedSeats.some(blockedSeat => 
          blockedSeat.row === seat.row && blockedSeat.col === seat.col
        );

        if (isBooked) {
          throw new Error(`Seat ${seat.row}-${seat.col} is already booked`);
        }
        
        if (isBlocked) {
          throw new Error(`Seat ${seat.row}-${seat.col} is currently blocked`);
        }
      }

      // Block the seats
      const expiresAt = new Date(Date.now() + blockDurationMinutes * 60 * 1000);
      await client.query(
        'INSERT INTO blocked_seats (show_id, seats, user_session, expires_at) VALUES ($1, $2, $3, $4)',
        [showId, JSON.stringify(seats), userSession, expiresAt]
      );

      return true;
    });
  }

  // Release blocked seats
  static async releaseBlockedSeats(showId, userSession) {
    await query(
      'DELETE FROM blocked_seats WHERE show_id = $1 AND user_session = $2',
      [showId, userSession]
    );
    return true;
  }

  // Clean expired blocked seats
  static async cleanExpiredBlocks() {
    await query('DELETE FROM blocked_seats WHERE expires_at <= NOW()');
    return true;
  }

  // Update show
  async update(updateData) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    for (const [key, value] of Object.entries(updateData)) {
      if (key !== 'id' && value !== undefined) {
        fields.push(`${key} = $${paramCount}`);
        values.push(value);
        paramCount++;
      }
    }

    if (fields.length === 0) return this;

    values.push(this.id);
    const queryText = `UPDATE shows SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = $${paramCount} RETURNING *`;
    
    const result = await query(queryText, values);
    return new Show(result.rows[0]);
  }

  // Delete show
  async delete() {
    await query('DELETE FROM shows WHERE id = $1', [this.id]);
    return true;
  }
}

module.exports = Show;