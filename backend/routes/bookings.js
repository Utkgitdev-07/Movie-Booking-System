const express = require('express');
const Booking = require('../models/Booking');
const Show = require('../models/Show');
const { validate, schemas } = require('../middleware/validation');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Create new booking
router.post('/', authenticateToken, validate(schemas.booking), async (req, res) => {
  try {
    const { show_id, seats, total_amount } = req.body;
    const userId = req.user.id;

    // Verify show exists
    const show = await Show.findById(show_id);
    if (!show) {
      return res.status(404).json({
        success: false,
        message: 'Show not found'
      });
    }

    // Check if show date has passed
    const showDate = new Date(show.show_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (showDate < today) {
      return res.status(400).json({
        success: false,
        message: 'Cannot book seats for past shows'
      });
    }

    // Validate seat count
    if (seats.length > 6) {
      return res.status(400).json({
        success: false,
        message: 'Maximum 6 seats allowed per booking'
      });
    }

    // Validate total amount
    const expectedAmount = seats.length * show.price;
    if (Math.abs(total_amount - expectedAmount) > 0.01) {
      return res.status(400).json({
        success: false,
        message: 'Invalid total amount'
      });
    }

    // Create booking
    const booking = await Booking.create({
      user_id: userId,
      show_id,
      seats,
      total_amount
    });

    // Release any blocked seats for this user session
    const userSession = `user_${userId}_${Date.now()}`;
    await Show.releaseBlockedSeats(show_id, userSession);

    // Get booking details
    const bookingDetails = await booking.getDetails();
    
    res.status(201).json({
      success: true,
      message: 'Booking confirmed successfully',
      data: bookingDetails
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to create booking'
    });
  }
});

// Get user's bookings
router.get('/my-bookings', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const bookings = await Booking.findByUserId(userId);
    
    res.json({
      success: true,
      data: bookings,
      count: bookings.length
    });
  } catch (error) {
    console.error('Get user bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch bookings',
      error: error.message
    });
  }
});

// Get booking by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findById(id);
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if user owns this booking
    if (booking.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const bookingDetails = await booking.getDetails();
    
    res.json({
      success: true,
      data: bookingDetails
    });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch booking',
      error: error.message
    });
  }
});

// Cancel booking
router.put('/:id/cancel', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findById(id);
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if user owns this booking
    if (booking.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Cancel the booking
    await booking.cancel();
    
    const bookingDetails = await booking.getDetails();
    
    res.json({
      success: true,
      message: 'Booking cancelled successfully',
      data: bookingDetails
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to cancel booking'
    });
  }
});

// Admin route - Get all bookings for a show
router.get('/show/:showId', authenticateToken, async (req, res) => {
  try {
    const { showId } = req.params;
    
    // Check if user is admin (simple check for demo)
    if (req.user.email !== 'admin@moviebooking.com') {
      return res.status(403).json({
        success: false,
        message: 'Admin access required'
      });
    }

    const { query } = require('../config/database');
    const result = await query(`
      SELECT 
        b.*,
        u.name as user_name,
        u.email as user_email,
        u.phone as user_phone
      FROM bookings b
      JOIN users u ON b.user_id = u.id
      WHERE b.show_id = $1 AND b.booking_status = 'confirmed'
      ORDER BY b.booking_date DESC
    `, [showId]);
    
    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length
    });
  } catch (error) {
    console.error('Get show bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch show bookings',
      error: error.message
    });
  }
});

module.exports = router;