import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const MovieDetails = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const cinemaId = searchParams.get('cinema');
  
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchMovieDetails();
    fetchShows();
  }, [id, cinemaId, selectedDate]);

  const fetchMovieDetails = async () => {
    try {
      const response = await axios.get(`/api/movies/${id}`);
      if (response.data.success) {
        setMovie(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching movie:', error);
      toast.error('Failed to load movie details');
    }
  };

  const fetchShows = async () => {
    try {
      let url = `/api/movies/${id}/shows`;
      const params = new URLSearchParams();
      
      if (cinemaId) {
        params.append('cinema_id', cinemaId);
      }
      if (selectedDate) {
        params.append('date', selectedDate);
      }
      
      if (params.toString()) {
        url += `?${params.toString()}`;
      }
      
      const response = await axios.get(url);
      if (response.data.success) {
        setShows(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching shows:', error);
      toast.error('Failed to load shows');
    } finally {
      setLoading(false);
    }
  };

  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    
    return dates;
  };

  const formatShowTime = (time) => {
    return new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div>Loading movie details...</div>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="container">
        <div className="text-center">
          <h2>Movie not found</h2>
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
        <Link to={cinemaId ? `/cinema/${cinemaId}` : '/'} className="btn btn-secondary mb-3">
          ← Back
        </Link>
        
        <div className="card">
          <div className="card-body">
            <div className="d-flex gap-4 flex-wrap">
              {movie.poster_url && (
                <img 
                  src={movie.poster_url} 
                  alt={movie.title}
                  style={{
                    width: '200px',
                    height: '300px',
                    objectFit: 'cover',
                    borderRadius: '8px'
                  }}
                />
              )}
              <div style={{ flex: 1 }}>
                <h1 style={{ 
                  fontSize: '2.5rem', 
                  marginBottom: '1rem',
                  color: '#333'
                }}>
                  {movie.title}
                </h1>
                
                <div className="mb-3">
                  <p><strong>Genre:</strong> {movie.genre || 'N/A'}</p>
                  <p><strong>Duration:</strong> {movie.duration} minutes</p>
                  <p><strong>Language:</strong> {movie.language || 'N/A'}</p>
                  {movie.rating > 0 && (
                    <p><strong>Rating:</strong> ⭐ {movie.rating}/10</p>
                  )}
                  {movie.release_date && (
                    <p><strong>Release Date:</strong> {formatDate(movie.release_date)}</p>
                  )}
                </div>
                
                {movie.description && (
                  <div>
                    <h3>Synopsis</h3>
                    <p className="text-muted">{movie.description}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="mb-4">Available Shows</h2>
        
        <div className="mb-4">
          <label className="form-label">Select Date:</label>
          <div className="d-flex gap-2 flex-wrap">
            {getAvailableDates().map(date => (
              <button
                key={date}
                onClick={() => setSelectedDate(date)}
                className={`btn ${selectedDate === date ? 'btn-primary' : 'btn-outline'}`}
                style={{ minWidth: '120px' }}
              >
                {formatDate(date)}
              </button>
            ))}
          </div>
        </div>

        {shows.length === 0 ? (
          <div className="text-center">
            <div className="card">
              <div className="card-body">
                <p className="text-muted">No shows available for the selected date.</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-2">
            {shows.map(show => (
              <div key={show.id} className="card">
                <div className="card-body">
                  <h4>{show.cinema_name}</h4>
                  <p className="text-muted mb-2">📍 {show.cinema_location}</p>
                  <p className="mb-2"><strong>Screen:</strong> {show.screen_name}</p>
                  <p className="mb-2"><strong>Time:</strong> {formatShowTime(show.show_time)}</p>
                  <p className="mb-3"><strong>Price:</strong> ₹{show.price}</p>
                  
                  <Link 
                    to={`/seat-selection/${show.id}`} 
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                  >
                    Select Seats
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;