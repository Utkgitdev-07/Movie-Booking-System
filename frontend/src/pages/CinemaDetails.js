import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const CinemaDetails = () => {
  const { id } = useParams();
  const [cinema, setCinema] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCinemaDetails();
    fetchCinemaMovies();
  }, [id]);

  const fetchCinemaDetails = async () => {
    try {
      const response = await axios.get(`/api/cinemas/${id}`);
      if (response.data.success) {
        setCinema(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching cinema:', error);
      toast.error('Failed to load cinema details');
    }
  };

  const fetchCinemaMovies = async () => {
    try {
      const response = await axios.get(`/api/cinemas/${id}/movies`);
      if (response.data.success) {
        setMovies(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching movies:', error);
      toast.error('Failed to load movies');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div>Loading cinema details...</div>
        </div>
      </div>
    );
  }

  if (!cinema) {
    return (
      <div className="container">
        <div className="text-center">
          <h2>Cinema not found</h2>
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
        <Link to="/" className="btn btn-secondary mb-3">
          ← Back to Cinemas
        </Link>
        
        <div className="card">
          <div className="card-body">
            <h1 style={{ 
              fontSize: '2.5rem', 
              marginBottom: '0.5rem',
              color: '#333'
            }}>
              {cinema.name}
            </h1>
            <p className="text-muted" style={{ fontSize: '1.1rem' }}>
              📍 {cinema.location}, {cinema.city}
            </p>
          </div>
        </div>
      </div>

      <div>
        <h2 className="mb-4">Now Showing</h2>
        {movies.length === 0 ? (
          <div className="text-center">
            <div className="card">
              <div className="card-body">
                <p className="text-muted">No movies currently playing at this cinema.</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-3">
            {movies.map(movie => (
              <div key={movie.id} className="card">
                <div className="card-body">
                  {movie.poster_url && (
                    <img 
                      src={movie.poster_url} 
                      alt={movie.title}
                      style={{
                        width: '100%',
                        height: '300px',
                        objectFit: 'cover',
                        borderRadius: '8px',
                        marginBottom: '1rem'
                      }}
                    />
                  )}
                  <h3 style={{ 
                    fontSize: '1.3rem', 
                    marginBottom: '0.5rem',
                    color: '#333'
                  }}>
                    {movie.title}
                  </h3>
                  <p className="text-muted mb-2">
                    <strong>Genre:</strong> {movie.genre || 'N/A'}
                  </p>
                  <p className="text-muted mb-2">
                    <strong>Duration:</strong> {movie.duration} minutes
                  </p>
                  <p className="text-muted mb-2">
                    <strong>Language:</strong> {movie.language || 'N/A'}
                  </p>
                  {movie.rating > 0 && (
                    <p className="text-muted mb-3">
                      <strong>Rating:</strong> ⭐ {movie.rating}/10
                    </p>
                  )}
                  {movie.description && (
                    <p className="text-muted mb-3" style={{ fontSize: '0.9rem' }}>
                      {movie.description.length > 100 
                        ? `${movie.description.substring(0, 100)}...` 
                        : movie.description
                      }
                    </p>
                  )}
                  <Link 
                    to={`/movie/${movie.id}?cinema=${id}`} 
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                  >
                    View Shows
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

export default CinemaDetails;