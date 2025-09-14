import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const BookingConfirmation = () => {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookingDetails();
  }, [bookingId]);

  const fetchBookingDetails = async () => {
    try {
      const response = await axios.get(`/api/bookings/${bookingId}`);
      if (response.data.success) {
        setBooking(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching booking details:', error);
      toast.error('Failed to load booking details');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeStr) => {
    return new Date(`2000-01-01T${timeStr}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div>Loading booking details...</div>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="container">
        <div className="text-center">
          <h2>Booking not found</h2>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ maxWidth: '600px', margin: '50px auto' }}>
        <div className="text-center mb-4">
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
          <h1 style={{ 
            color: '#28a745',
            fontSize: '2.5rem',
            marginBottom: '0.5rem'
          }}>
            Booking Confirmed!
          </h1>
          <p className="text-muted">
            Your booking has been successfully confirmed. Please arrive 15 minutes before the show time.
          </p>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 style={{ margin: 0, color: '#333' }}>Booking Details</h3>
          </div>
          <div className="card-body">
            <div className="mb-4">
              <h4 style={{ color: '#333', marginBottom: '1rem' }}>
                {booking.movie_title}
              </h4>
              
              <div className="grid grid-2" style={{ gap: '1rem' }}>
                <div>
                  <p><strong>Booking ID:</strong> #{booking.id}</p>
                  <p><strong>Cinema:</strong> {booking.cinema_name}</p>
                  <p><strong>Location:</strong> {booking.cinema_location}</p>
                  <p><strong>Screen:</strong> {booking.screen_name}</p>
                </div>
                <div>
                  <p><strong>Date:</strong> {formatDate(booking.show_date)}</p>
                  <p><strong>Time:</strong> {formatTime(booking.show_time)}</p>
                  <p><strong>Duration:</strong> {booking.movie_duration} minutes</p>
                  <p><strong>Genre:</strong> {booking.movie_genre}</p>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <h4 style={{ color: '#333', marginBottom: '1rem' }}>Seat Details</h4>
              <div className="d-flex gap-2 flex-wrap mb-3">
                {booking.seats.map((seat, index) => (
                  <span 
                    key={index}
                    className="btn btn-outline"
                    style={{ 
                      fontSize: '0.9rem',
                      padding: '0.5rem 1rem'
                    }}
                  >
                    {String.fromCharCode(64 + seat.row)}{seat.col}
                  </span>
                ))}
              </div>
              <p><strong>Total Seats:</strong> {booking.seats.length}</p>
            </div>

            <div className="mb-4">
              <h4 style={{ color: '#333', marginBottom: '1rem' }}>Payment Details</h4>
              <div className="d-flex justify-content-between align-items-center">
                <span>Price per seat:</span>
                <span>₹{booking.price}</span>
              </div>
              <div className="d-flex justify-content-between align-items-center">
                <span>Number of seats:</span>
                <span>{booking.seats.length}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between align-items-center" style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                <span>Total Amount:</span>
                <span>₹{booking.total_amount}</span>
              </div>
            </div>

            <div className="text-muted" style={{ fontSize: '0.9rem' }}>
              <p><strong>Booking Date:</strong> {new Date(booking.booking_date).toLocaleString()}</p>
              <p><strong>Status:</strong> <span style={{ color: '#28a745', fontWeight: 'bold' }}>{booking.booking_status.toUpperCase()}</span></p>
            </div>
          </div>
        </div>

        <div className="text-center mt-4">
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Link to="/booking-history" className="btn btn-primary">
              View All Bookings
            </Link>
            <Link to="/" className="btn btn-outline">
              Book More Movies
            </Link>
          </div>
        </div>

        <div className="card mt-4" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="card-body">
            <h5 style={{ color: '#333', marginBottom: '1rem' }}>Important Instructions:</h5>
            <ul style={{ margin: 0, paddingLeft: '20px' }}>
              <li>Please arrive at the cinema 15 minutes before the show time</li>
              <li>Bring a valid ID for verification</li>
              <li>Show this booking confirmation at the ticket counter</li>
              <li>Seats are non-transferable</li>
              <li>No refunds for no-show bookings</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;