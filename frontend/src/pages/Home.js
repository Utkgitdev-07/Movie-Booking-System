import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const Home = () => {
  const [cinemas, setCinemas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCinemas();
  }, []);

  const fetchCinemas = async () => {
    try {
      const response = await axios.get('/api/cinemas');
      if (response.data.success) {
        setCinemas(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching cinemas:', error);
      toast.error('Failed to load cinemas');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div>Loading cinemas...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="text-center mb-5">
        <h1 style={{ 
          fontSize: '3rem', 
          fontWeight: 'bold', 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '1rem'
        }}>
          Welcome to MovieBooking
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '600px', margin: '0 auto' }}>
          Book your favorite movies at the best cinemas in town. 
          Choose your seats, confirm your booking, and enjoy the show!
        </p>
      </div>

      <div className="mb-4">
        <h2 className="text-center mb-4">Available Cinemas</h2>
        {cinemas.length === 0 ? (
          <div className="text-center">
            <p className="text-muted">No cinemas available at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-2">
            {cinemas.map(cinema => (
              <div key={cinema.id} className="card">
                <div className="card-body">
                  <h3 style={{ 
                    fontSize: '1.5rem', 
                    marginBottom: '0.5rem',
                    color: '#333'
                  }}>
                    {cinema.name}
                  </h3>
                  <p className="text-muted mb-3">
                    📍 {cinema.location}, {cinema.city}
                  </p>
                  <Link 
                    to={`/cinema/${cinema.id}`} 
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                  >
                    View Movies & Shows
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="text-center mt-5">
        <div className="grid grid-3" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div className="card">
            <div className="card-body text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎬</div>
              <h4>Browse Movies</h4>
              <p className="text-muted">Discover the latest movies playing at our cinemas</p>
            </div>
          </div>
          <div className="card">
            <div className="card-body text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎫</div>
              <h4>Select Seats</h4>
              <p className="text-muted">Choose your preferred seats with our interactive seat map</p>
            </div>
          </div>
          <div className="card">
            <div className="card-body text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
              <h4>Book & Enjoy</h4>
              <p className="text-muted">Confirm your booking and enjoy the movie experience</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;