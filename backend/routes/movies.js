const express = require('express');
const Movie = require('../models/Movie');
const { validate, schemas } = require('../middleware/validation');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Get all movies
router.get('/', async (req, res) => {
  try {
    const movies = await Movie.findAll();
    
    res.json({
      success: true,
      data: movies,
      count: movies.length
    });
  } catch (error) {
    console.error('Get movies error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch movies',
      error: error.message
    });
  }
});

// Get movie by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await Movie.findById(id);
    
    if (!movie) {
      return res.status(404).json({
        success: false,
        message: 'Movie not found'
      });
    }

    res.json({
      success: true,
      data: movie
    });
  } catch (error) {
    console.error('Get movie error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch movie',
      error: error.message
    });
  }
});

// Get shows for a movie
router.get('/:id/shows', async (req, res) => {
  try {
    const { id } = req.params;
    const { cinema_id, date } = req.query;
    
    const movie = await Movie.findById(id);
    if (!movie) {
      return res.status(404).json({
        success: false,
        message: 'Movie not found'
      });
    }

    let shows;
    if (cinema_id && date) {
      shows = await movie.getShowsByCinemaAndDate(cinema_id, date);
    } else {
      shows = await movie.getShows(cinema_id);
    }
    
    res.json({
      success: true,
      data: shows,
      count: shows.length
    });
  } catch (error) {
    console.error('Get movie shows error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch movie shows',
      error: error.message
    });
  }
});

// Admin routes (protected)
// Create new movie
router.post('/', authenticateToken, requireAdmin, validate(schemas.movie), async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Movie created successfully',
      data: movie
    });
  } catch (error) {
    console.error('Create movie error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create movie',
      error: error.message
    });
  }
});

// Update movie
router.put('/:id', authenticateToken, requireAdmin, validate(schemas.movie), async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await Movie.findById(id);
    
    if (!movie) {
      return res.status(404).json({
        success: false,
        message: 'Movie not found'
      });
    }

    const updatedMovie = await movie.update(req.body);
    
    res.json({
      success: true,
      message: 'Movie updated successfully',
      data: updatedMovie
    });
  } catch (error) {
    console.error('Update movie error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update movie',
      error: error.message
    });
  }
});

// Delete movie
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await Movie.findById(id);
    
    if (!movie) {
      return res.status(404).json({
        success: false,
        message: 'Movie not found'
      });
    }

    await movie.delete();
    
    res.json({
      success: true,
      message: 'Movie deleted successfully'
    });
  } catch (error) {
    console.error('Delete movie error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete movie',
      error: error.message
    });
  }
});

module.exports = router;