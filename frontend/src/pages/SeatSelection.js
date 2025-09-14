import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const SeatSelection = () => {
  const { showId } = useParams();
  const navigate = useNavigate();
  
  const [showData, setShowData] = useState(null);
  const [seatLayout, setSeatLayout] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    fetchShowData();
    
    // Cleanup function to release blocked seats when component unmounts
    return () => {
      if (selectedSeats.length > 0) {
        releaseSeats();
      }
    };
  }, [showId]);

  const fetchShowData = async () => {
    try {
      const response = await axios.get(`/api/shows/${showId}`);
      if (response.data.success) {
        setShowData(response.data.data);
        setSeatLayout(response.data.data.seatLayout);
      }
    } catch (error) {
      console.error('Error fetching show data:', error);
      toast.error('Failed to load show details');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleSeatClick = async (seat) => {
    if (seat.status === 'booked' || seat.status === 'blocked') {
      toast.warning('This seat is not available');
      return;
    }

    const isSelected = selectedSeats.some(s => s.row === seat.row && s.col === seat.col);
    
    if (isSelected) {
      // Deselect seat
      setSelectedSeats(prev => prev.filter(s => !(s.row === seat.row && s.col === seat.col)));
    } else {
      // Check max seats limit
      if (selectedSeats.length >= 6) {
        toast.warning('Maximum 6 seats allowed per booking');
        return;
      }
      
      // Select seat
      const newSelectedSeats = [...selectedSeats, { row: seat.row, col: seat.col }];
      setSelectedSeats(newSelectedSeats);
      
      // Block seats temporarily
      try {
        await blockSeats(newSelectedSeats);
      } catch (error) {
        console.error('Error blocking seats:', error);
        toast.error('Failed to block seats. Please try again.');
      }
    }
  };

  const blockSeats = async (seats) => {
    const userSession = `user_${Date.now()}_${Math.random()}`;
    await axios.post(`/api/shows/${showId}/block-seats`, {
      seats,
      userSession
    });
  };

  const releaseSeats = async () => {
    try {
      const userSession = `user_${Date.now()}_${Math.random()}`;
      await axios.post(`/api/shows/${showId}/release-seats`, {
        userSession
      });
    } catch (error) {
      console.error('Error releasing seats:', error);
    }
  };

  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      toast.warning('Please select at least one seat');
      return;
    }

    setBooking(true);
    
    try {
      const totalAmount = selectedSeats.length * showData.show.price;
      
      const response = await axios.post('/api/bookings', {
        show_id: showId,
        seats: selectedSeats,
        total_amount: totalAmount
      });

      if (response.data.success) {
        toast.success('Booking confirmed!');
        navigate(`/booking-confirmation/${response.data.data.id}`);
      } else {
        toast.error(response.data.message || 'Booking failed');
      }
    } catch (error) {
      console.error('Booking error:', error);
      const errorMessage = error.response?.data?.message || 'Booking failed. Please try again.';
      toast.error(errorMessage);
    } finally {
      setBooking(false);
    }
  };

  const getSeatStatus = (seat) => {
    const isSelected = selectedSeats.some(s => s.row === seat.row && s.col === seat.col);
    if (isSelected) return 'selected';
    return seat.status;
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div>Loading seat layout...</div>
        </div>
      </div>
    );
  }

  if (!showData) {
    return (
      <div className="container">
        <div className="text-center">
          <h2>Show not found</h2>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="mb-4">
        <Link to={`/movie/${showData.show.movie_id}`} className="btn btn-secondary mb-3">
          ← Back to Movie
        </Link>
        
        <div className="card">
          <div className="card-body">
            <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
              {showData.show.movie_title}
            </h1>
            <div className="d-flex gap-4 flex-wrap">
              <p><strong>Cinema:</strong> {showData.show.cinema_name}</p>
              <p><strong>Screen:</strong> {showData.show.screen_name}</p>
              <p><strong>Date:</strong> {new Date(showData.show.show_date).toLocaleDateString()}</p>
              <p><strong>Time:</strong> {new Date(`2000-01-01T${showData.show.show_time}`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}</p>
              <p><strong>Price:</strong> ₹{showData.show.price} per seat</p>
            </div>
          </div>
        </div>
      </div>

      <div className="seat-layout">
        <div className="screen">
          🎬 SCREEN 🎬
        </div>
        
        <div className="seat-grid">
          {seatLayout.map((row, rowIndex) => (
            <div key={rowIndex} className="seat-row">
              <span style={{ 
                width: '30px', 
                textAlign: 'center', 
                fontWeight: 'bold',
                marginRight: '10px',
                alignSelf: 'center'
              }}>
                {String.fromCharCode(65 + rowIndex)}
              </span>
              {row.map((seat, seatIndex) => (
                <button
                  key={`${seat.row}-${seat.col}`}
                  className={`seat ${getSeatStatus(seat)}`}
                  onClick={() => handleSeatClick(seat)}
                  disabled={seat.status === 'booked' || seat.status === 'blocked'}
                >
                  {seat.col}
                </button>
              ))}
            </div>
          ))}
        </div>
        
        <div className="seat-info">
          <div className="seat-legend">
            <div className="legend-color available"></div>
            <span>Available</span>
          </div>
          <div className="seat-legend">
            <div className="legend-color selected"></div>
            <span>Selected</span>
          </div>
          <div className="seat-legend">
            <div className="legend-color booked"></div>
            <span>Booked</span>
          </div>
          <div className="seat-legend">
            <div className="legend-color blocked"></div>
            <span>Blocked</span>
          </div>
        </div>
      </div>

      {selectedSeats.length > 0 && (
        <div className="card mt-4">
          <div className="card-body">
            <h3>Selected Seats</h3>
            <div className="mb-3">
              <p><strong>Seats:</strong> {selectedSeats.map(seat => 
                `${String.fromCharCode(64 + seat.row)}${seat.col}`
              ).join(', ')}</p>
              <p><strong>Total Seats:</strong> {selectedSeats.length}</p>
              <p><strong>Price per seat:</strong> ₹{showData.show.price}</p>
              <p><strong>Total Amount:</strong> ₹{selectedSeats.length * showData.show.price}</p>
            </div>
            
            <div className="d-flex gap-3">
              <button
                onClick={handleBooking}
                className="btn btn-success"
                disabled={booking}
                style={{ minWidth: '150px' }}
              >
                {booking ? 'Processing...' : 'Confirm Booking'}
              </button>
              <button
                onClick={() => setSelectedSeats([])}
                className="btn btn-outline"
                disabled={booking}
              >
                Clear Selection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SeatSelection;