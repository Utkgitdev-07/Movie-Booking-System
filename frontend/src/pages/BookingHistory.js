import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, confirmed, cancelled

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get('/api/users/bookings');
      if (response.data.success) {
        setBookings(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast.error('Failed to load booking history');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      const response = await axios.put(`/api/bookings/${bookingId}/cancel`);
      if (response.data.success) {
        toast.success('Booking cancelled successfully');
        fetchBookings(); // Refresh the list
      } else {
        toast.error(response.data.message || 'Failed to cancel booking');
      }
    } catch (error) {
      console.error('Error cancelling booking:', error);
      toast.error(error.response?.data?.message || 'Failed to cancel booking');
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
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

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return '#28a745';
      case 'cancelled':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  };

  const canCancelBooking = (booking) => {
    const showDate = new Date(booking.show_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return booking.booking_status === 'confirmed' && showDate > today;
  };

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'all') return true;
    return booking.booking_status.toLowerCase() === filter;
  });

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div>Loading booking history...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="mb-4">
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
          My Bookings
        </h1>
        <p className="text-muted">
          Manage and view all your movie bookings
        </p>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center">
          <div className="card">
            <div className="card-body">
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎬</div>
              <h3>No Bookings Yet</h3>
              <p className="text-muted mb-4">
                You haven't made any bookings yet. Start exploring movies and book your first show!
              </p>
              <Link to="/" className="btn btn-primary">
                Browse Movies
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-4">
            <div className="d-flex gap-3 align-items-center flex-wrap">
              <span><strong>Filter by status:</strong></span>
              <button
                onClick={() => setFilter('all')}
                className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-outline'}`}
              >
                All ({bookings.length})
              </button>
              <button
                onClick={() => setFilter('confirmed')}
                className={`btn ${filter === 'confirmed' ? 'btn-primary' : 'btn-outline'}`}
              >
                Confirmed ({bookings.filter(b => b.booking_status === 'confirmed').length})
              </button>
              <button
                onClick={() => setFilter('cancelled')}
                className={`btn ${filter === 'cancelled' ? 'btn-primary' : 'btn-outline'}`}
              >
                Cancelled ({bookings.filter(b => b.booking_status === 'cancelled').length})
              </button>
            </div>
          </div>

          <div className="grid grid-2">
            {filteredBookings.map(booking => (
              <div key={booking.id} className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <h4 style={{ color: '#333', marginBottom: '0.5rem' }}>
                        {booking.movie_title}
                      </h4>
                      <p className="text-muted" style={{ fontSize: '0.9rem' }}>
                        Booking ID: #{booking.id}
                      </p>
                    </div>
                    <span
                      style={{
                        color: getStatusColor(booking.booking_status),
                        fontWeight: 'bold',
                        fontSize: '0.9rem'
                      }}
                    >
                      {booking.booking_status.toUpperCase()}
                    </span>
                  </div>

                  <div className="mb-3">
                    <p><strong>Cinema:</strong> {booking.cinema_name}</p>
                    <p><strong>Location:</strong> {booking.cinema_location}</p>
                    <p><strong>Screen:</strong> {booking.screen_name}</p>
                    <p><strong>Date:</strong> {formatDate(booking.show_date)}</p>
                    <p><strong>Time:</strong> {formatTime(booking.show_time)}</p>
                  </div>

                  <div className="mb-3">
                    <p><strong>Seats:</strong></p>
                    <div className="d-flex gap-2 flex-wrap">
                      {booking.seats.map((seat, index) => (
                        <span 
                          key={index}
                          className="btn btn-outline"
                          style={{ 
                            fontSize: '0.8rem',
                            padding: '0.25rem 0.5rem'
                          }}
                        >
                          {String.fromCharCode(64 + seat.row)}{seat.col}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span><strong>Total Amount:</strong> ₹{booking.total_amount}</span>
                    <span className="text-muted" style={{ fontSize: '0.9rem' }}>
                      {new Date(booking.booking_date).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="d-flex gap-2 flex-wrap">
                    <Link 
                      to={`/booking-confirmation/${booking.id}`} 
                      className="btn btn-primary"
                    >
                      View Details
                    </Link>
                    
                    {canCancelBooking(booking) && (
                      <button
                        onClick={() => handleCancelBooking(booking.id)}
                        className="btn btn-danger"
                      >
                        Cancel Booking
                      </button>
                    )}
                    
                    {booking.booking_status === 'confirmed' && (
                      <Link 
                        to={`/seat-selection/${booking.show_id}`} 
                        className="btn btn-outline"
                      >
                        Book Again
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredBookings.length === 0 && filter !== 'all' && (
            <div className="text-center">
              <div className="card">
                <div className="card-body">
                  <p className="text-muted">No {filter} bookings found.</p>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default BookingHistory;