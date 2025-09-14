const express = require('express');
const Show = require('../models/Show');
const { validate, schemas } = require('../middleware/validation');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Get show by ID with seat layout
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const show = await Show.findById(id);
    
    if (!show) {
      return res.status(404).json({
        success: false,
        message: 'Show not found'
      });
    }

    // Get seat layout
    const seatLayout = await new Show(show).getSeatLayout();
    
    res.json({
      success: true,
      data: seatLayout
    });
  } catch (error) {
    console.error('Get show error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch show',
      error: error.message
    });
  }
});

// Block seats temporarily
router.post('/:id/block-seats', async (req, res) => {
  try {
    const { id } = req.params;
    const { seats, userSession } = req.body;

    if (!seats || !Array.isArray(seats) || seats.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Seats array is required'
      });
    }

    if (!userSession) {
      return res.status(400).json({
        success: false,
        message: 'User session is required'
      });
    }

    // Validate seats format
    for (const seat of seats) {
      if (!seat.row || !seat.col || typeof seat.row !== 'number' || typeof seat.col !== 'number') {
        return res.status(400).json({
          success: false,
          message: 'Invalid seat format. Each seat must have row and col properties'
        });
      }
    }

    await Show.blockSeats(id, seats, userSession);
    
    res.json({
      success: true,
      message: 'Seats blocked successfully',
      data: {
        seats,
        expiresIn: '10 minutes'
      }
    });
  } catch (error) {
    console.error('Block seats error:', error);
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to block seats'
    });
  }
});

// Release blocked seats
router.post('/:id/release-seats', async (req, res) => {
  try {
    const { id } = req.params;
    const { userSession } = req.body;

    if (!userSession) {
      return res.status(400).json({
        success: false,
        message: 'User session is required'
      });
    }

    await Show.releaseBlockedSeats(id, userSession);
    
    res.json({
      success: true,
      message: 'Seats released successfully'
    });
  } catch (error) {
    console.error('Release seats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to release seats',
      error: error.message
    });
  }
});

// Clean expired blocked seats (admin endpoint)
router.post('/cleanup-expired', authenticateToken, requireAdmin, async (req, res) => {
  try {
    await Show.cleanExpiredBlocks();
    
    res.json({
      success: true,
      message: 'Expired blocked seats cleaned up successfully'
    });
  } catch (error) {
    console.error('Cleanup expired seats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to cleanup expired seats',
      error: error.message
    });
  }
});

// Admin routes (protected)
// Create new show
router.post('/', authenticateToken, requireAdmin, validate(schemas.show), async (req, res) => {
  try {
    const show = await Show.create(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Show created successfully',
      data: show
    });
  } catch (error) {
    console.error('Create show error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create show',
      error: error.message
    });
  }
});

// Update show
router.put('/:id', authenticateToken, requireAdmin, validate(schemas.show), async (req, res) => {
  try {
    const { id } = req.params;
    const show = await Show.findById(id);
    
    if (!show) {
      return res.status(404).json({
        success: false,
        message: 'Show not found'
      });
    }

    const showInstance = new Show(show);
    const updatedShow = await showInstance.update(req.body);
    
    res.json({
      success: true,
      message: 'Show updated successfully',
      data: updatedShow
    });
  } catch (error) {
    console.error('Update show error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update show',
      error: error.message
    });
  }
});

// Delete show
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const show = await Show.findById(id);
    
    if (!show) {
      return res.status(404).json({
        success: false,
        message: 'Show not found'
      });
    }

    const showInstance = new Show(show);
    await showInstance.delete();
    
    res.json({
      success: true,
      message: 'Show deleted successfully'
    });
  } catch (error) {
    console.error('Delete show error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete show',
      error: error.message
    });
  }
});

module.exports = router;