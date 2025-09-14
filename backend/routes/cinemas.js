const express = require('express');
const Cinema = require('../models/Cinema');
const { validate, schemas } = require('../middleware/validation');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Get all cinemas
router.get('/', async (req, res) => {
  try {
    const cinemas = await Cinema.findAll();
    
    res.json({
      success: true,
      data: cinemas,
      count: cinemas.length
    });
  } catch (error) {
    console.error('Get cinemas error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch cinemas',
      error: error.message
    });
  }
});

// Get cinema by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const cinema = await Cinema.findById(id);
    
    if (!cinema) {
      return res.status(404).json({
        success: false,
        message: 'Cinema not found'
      });
    }

    res.json({
      success: true,
      data: cinema
    });
  } catch (error) {
    console.error('Get cinema error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch cinema',
      error: error.message
    });
  }
});

// Get movies playing at a cinema
router.get('/:id/movies', async (req, res) => {
  try {
    const { id } = req.params;
    const cinema = await Cinema.findById(id);
    
    if (!cinema) {
      return res.status(404).json({
        success: false,
        message: 'Cinema not found'
      });
    }

    const movies = await cinema.getCurrentMovies();
    
    res.json({
      success: true,
      data: movies,
      count: movies.length
    });
  } catch (error) {
    console.error('Get cinema movies error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch cinema movies',
      error: error.message
    });
  }
});

// Get screens for a cinema
router.get('/:id/screens', async (req, res) => {
  try {
    const { id } = req.params;
    const cinema = await Cinema.findById(id);
    
    if (!cinema) {
      return res.status(404).json({
        success: false,
        message: 'Cinema not found'
      });
    }

    const screens = await cinema.getScreens();
    
    res.json({
      success: true,
      data: screens,
      count: screens.length
    });
  } catch (error) {
    console.error('Get cinema screens error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch cinema screens',
      error: error.message
    });
  }
});

// Admin routes (protected)
// Create new cinema
router.post('/', authenticateToken, requireAdmin, validate(schemas.cinema), async (req, res) => {
  try {
    const cinema = await Cinema.create(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Cinema created successfully',
      data: cinema
    });
  } catch (error) {
    console.error('Create cinema error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create cinema',
      error: error.message
    });
  }
});

// Update cinema
router.put('/:id', authenticateToken, requireAdmin, validate(schemas.cinema), async (req, res) => {
  try {
    const { id } = req.params;
    const cinema = await Cinema.findById(id);
    
    if (!cinema) {
      return res.status(404).json({
        success: false,
        message: 'Cinema not found'
      });
    }

    const updatedCinema = await cinema.update(req.body);
    
    res.json({
      success: true,
      message: 'Cinema updated successfully',
      data: updatedCinema
    });
  } catch (error) {
    console.error('Update cinema error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update cinema',
      error: error.message
    });
  }
});

// Delete cinema
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const cinema = await Cinema.findById(id);
    
    if (!cinema) {
      return res.status(404).json({
        success: false,
        message: 'Cinema not found'
      });
    }

    await cinema.delete();
    
    res.json({
      success: true,
      message: 'Cinema deleted successfully'
    });
  } catch (error) {
    console.error('Delete cinema error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete cinema',
      error: error.message
    });
  }
});

module.exports = router;