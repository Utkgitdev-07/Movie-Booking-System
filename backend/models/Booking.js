const { query, transaction } = require('../config/database');

class Booking {
  constructor(data) {
    this.id = data.id;
    this.user_id = data.user_id;
    this.show_id = data.show_id;
    this.seats = data.seats;
    this.total_amount = data.total_amount;
    this.booking_status = data.booking_status;
    this.booking_date = data.booking_date;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
  }

  // Create new booking
  static async create(bookingData) {
    const { user_id, show_id, seats, total_amount } = bookingData;
    
    return await transaction(async (client) => {
      // Verify seats are still available
      const show = await client.query(`
        SELECT s.*, scr.rows, scr.columns, scr.total_seats
        FROM shows s
        JOIN screens scr ON s.screen_id = scr.id
        WHERE s.id = $1
      `, [show_id]);

      if (show.rows.length === 0) {
        throw new Error('Show not found');
      }

      // Check if seats are already booked
      const existingBookings = await client.query(`
        SELECT seats FROM bookings 
        WHERE show_id = $1 AND booking_status = 'confirmed'
      `, [show_id]);

      const bookedSeats = [];
      existingBookings.rows.forEach(row => {
        if (row.seats && Array.isArray(row.seats)) {
          bookedSeats.push(...row.seats);
        }
      });

      // Validate each seat
      for (const seat of seats) {
        const isBooked = bookedSeats.some(bookedSeat => 
          bookedSeat.row === seat.row && bookedSeat.col === seat.col
        );

        if (isBooked) {
          throw new Error(`Seat ${seat.row}-${seat.col} is already booked`);
        }

        // Validate seat position
        if (seat.row < 1 || seat.row > show.rows[0].rows || 
            seat.col < 1 || seat.col > show.rows[0].columns) {
          throw new Error(`Invalid seat position: ${seat.row}-${seat.col}`);
        }
      }

      // Create the booking
      const result = await client.query(
        'INSERT INTO bookings (user_id, show_id, seats, total_amount) VALUES ($1, $2, $3, $4) RETURNING *',
        [user_id, show_id, JSON.stringify(seats), total_amount]
      );

      return new Booking(result.rows[0]);
    });
  }

  // Find booking by ID
  static async findById(id) {
    const result = await query(`
      SELECT 
        b.*,
        u.name as user_name,
        u.email as user_email,
        s.show_date,
        s.show_time,
        s.price,
        m.title as movie_title,
        m.duration as movie_duration,
        scr.name as screen_name,
        c.name as cinema_name,
        c.location as cinema_location
      FROM bookings b
      JOIN users u ON b.user_id = u.id
      JOIN shows s ON b.show_id = s.id
      JOIN movies m ON s.movie_id = m.id
      JOIN screens scr ON s.screen_id = scr.id
      JOIN cinemas c ON scr.cinema_id = c.id
      WHERE b.id = $1
    `, [id]);
    
    return result.rows.length > 0 ? new Booking(result.rows[0]) : null;
  }

  // Get bookings by user ID
  static async findByUserId(userId) {
    const result = await query(`
      SELECT 
        b.*,
        s.show_date,
        s.show_time,
        s.price,
        m.title as movie_title,
        m.duration as movie_duration,
        m.poster_url,
        scr.name as screen_name,
        c.name as cinema_name,
        c.location as cinema_location
      FROM bookings b
      JOIN shows s ON b.show_id = s.id
      JOIN movies m ON s.movie_id = m.id
      JOIN screens scr ON s.screen_id = scr.id
      JOIN cinemas c ON scr.cinema_id = c.id
      WHERE b.user_id = $1
      ORDER BY b.booking_date DESC
    `, [userId]);
    
    return result.rows.map(row => new Booking(row));
  }

  // Cancel booking
  async cancel() {
    if (this.booking_status === 'cancelled') {
      throw new Error('Booking is already cancelled');
    }

    // Check if show date has passed (can't cancel past shows)
    const show = await query('SELECT show_date FROM shows WHERE id = $1', [this.show_id]);
    if (show.rows.length > 0) {
      const showDate = new Date(show.rows[0].show_date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (showDate <= today) {
        throw new Error('Cannot cancel booking for past shows');
      }
    }

    await query(
      'UPDATE bookings SET booking_status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2',
      ['cancelled', this.id]
    );

    this.booking_status = 'cancelled';
    return this;
  }

  // Get booking details with all related information
  async getDetails() {
    const result = await query(`
      SELECT 
        b.*,
        u.name as user_name,
        u.email as user_email,
        s.show_date,
        s.show_time,
        s.price,
        m.title as movie_title,
        m.duration as movie_duration,
        m.genre as movie_genre,
        m.poster_url,
        scr.name as screen_name,
        scr.rows,
        scr.columns,
        c.name as cinema_name,
        c.location as cinema_location
      FROM bookings b
      JOIN users u ON b.user_id = u.id
      JOIN shows s ON b.show_id = s.id
      JOIN movies m ON s.movie_id = m.id
      JOIN screens scr ON s.screen_id = scr.id
      JOIN cinemas c ON scr.cinema_id = c.id
      WHERE b.id = $1
    `, [this.id]);
    
    return result.rows.length > 0 ? result.rows[0] : null;
  }

  // Update booking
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
    const queryText = `UPDATE bookings SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = $${paramCount} RETURNING *`;
    
    const result = await query(queryText, values);
    return new Booking(result.rows[0]);
  }

  // Delete booking (hard delete)
  async delete() {
    await query('DELETE FROM bookings WHERE id = $1', [this.id]);
    return true;
  }
}

module.exports = Booking;