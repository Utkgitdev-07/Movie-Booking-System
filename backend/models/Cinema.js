const { query } = require('../config/database');

class Cinema {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.location = data.location;
    this.city = data.city;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
  }

  // Get all cinemas
  static async findAll() {
    const result = await query('SELECT * FROM cinemas ORDER BY name');
    return result.rows.map(row => new Cinema(row));
  }

  // Find cinema by ID
  static async findById(id) {
    const result = await query('SELECT * FROM cinemas WHERE id = $1', [id]);
    return result.rows.length > 0 ? new Cinema(result.rows[0]) : null;
  }

  // Create new cinema
  static async create(cinemaData) {
    const { name, location, city } = cinemaData;
    const result = await query(
      'INSERT INTO cinemas (name, location, city) VALUES ($1, $2, $3) RETURNING *',
      [name, location, city]
    );
    return new Cinema(result.rows[0]);
  }

  // Update cinema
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
    const queryText = `UPDATE cinemas SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = $${paramCount} RETURNING *`;
    
    const result = await query(queryText, values);
    return new Cinema(result.rows[0]);
  }

  // Delete cinema
  async delete() {
    await query('DELETE FROM cinemas WHERE id = $1', [this.id]);
    return true;
  }

  // Get all screens for this cinema
  async getScreens() {
    const result = await query('SELECT * FROM screens WHERE cinema_id = $1 ORDER BY name', [this.id]);
    return result.rows;
  }

  // Get all movies currently playing at this cinema
  async getCurrentMovies() {
    const result = await query(`
      SELECT DISTINCT 
        m.*,
        MIN(s.show_date) as earliest_show_date,
        MAX(s.show_date) as latest_show_date
      FROM movies m
      JOIN shows s ON m.id = s.movie_id
      JOIN screens scr ON s.screen_id = scr.id
      WHERE scr.cinema_id = $1 
        AND s.show_date >= CURRENT_DATE
        AND s.status = 'active'
      GROUP BY m.id, m.title, m.description, m.duration, m.genre, m.language, m.rating, m.poster_url, m.release_date, m.created_at, m.updated_at
      ORDER BY m.title
    `, [this.id]);
    
    return result.rows;
  }
}

module.exports = Cinema;