const { query } = require('../config/database');

class Movie {
  constructor(data) {
    this.id = data.id;
    this.title = data.title;
    this.description = data.description;
    this.duration = data.duration;
    this.genre = data.genre;
    this.language = data.language;
    this.rating = data.rating;
    this.poster_url = data.poster_url;
    this.release_date = data.release_date;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
  }

  // Get all movies
  static async findAll() {
    const result = await query('SELECT * FROM movies ORDER BY title');
    return result.rows.map(row => new Movie(row));
  }

  // Find movie by ID
  static async findById(id) {
    const result = await query('SELECT * FROM movies WHERE id = $1', [id]);
    return result.rows.length > 0 ? new Movie(result.rows[0]) : null;
  }

  // Create new movie
  static async create(movieData) {
    const { title, description, duration, genre, language, rating, poster_url, release_date } = movieData;
    const result = await query(
      'INSERT INTO movies (title, description, duration, genre, language, rating, poster_url, release_date) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [title, description, duration, genre, language, rating, poster_url, release_date]
    );
    return new Movie(result.rows[0]);
  }

  // Update movie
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
    const queryText = `UPDATE movies SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = $${paramCount} RETURNING *`;
    
    const result = await query(queryText, values);
    return new Movie(result.rows[0]);
  }

  // Delete movie
  async delete() {
    await query('DELETE FROM movies WHERE id = $1', [this.id]);
    return true;
  }

  // Get all shows for this movie
  async getShows(cinemaId = null) {
    let queryText = `
      SELECT 
        s.*,
        scr.name as screen_name,
        c.name as cinema_name,
        c.location as cinema_location,
        c.id as cinema_id
      FROM shows s
      JOIN screens scr ON s.screen_id = scr.id
      JOIN cinemas c ON scr.cinema_id = c.id
      WHERE s.movie_id = $1 AND s.show_date >= CURRENT_DATE AND s.status = 'active'
    `;
    
    const params = [this.id];
    
    if (cinemaId) {
      queryText += ' AND c.id = $2';
      params.push(cinemaId);
    }
    
    queryText += ' ORDER BY s.show_date, s.show_time';
    
    const result = await query(queryText, params);
    return result.rows;
  }

  // Get shows for a specific cinema and date
  async getShowsByCinemaAndDate(cinemaId, date) {
    const result = await query(`
      SELECT 
        s.*,
        scr.name as screen_name,
        c.name as cinema_name,
        c.location as cinema_location
      FROM shows s
      JOIN screens scr ON s.screen_id = scr.id
      JOIN cinemas c ON scr.cinema_id = c.id
      WHERE s.movie_id = $1 
        AND c.id = $2 
        AND s.show_date = $3 
        AND s.status = 'active'
      ORDER BY s.show_time
    `, [this.id, cinemaId, date]);
    
    return result.rows;
  }
}

module.exports = Movie;