import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <nav style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '1rem 0',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }}>
      <div className="container">
        <div className="d-flex justify-content-between align-items-center">
          <Link 
            to="/" 
            style={{ 
              color: 'white', 
              textDecoration: 'none', 
              fontSize: '24px', 
              fontWeight: 'bold' 
            }}
          >
            🎬 MovieBooking
          </Link>
          
          <div className="d-flex align-items-center gap-3">
            {isAuthenticated ? (
              <>
                <span style={{ color: 'white' }}>
                  Welcome, {user?.name}
                </span>
                <Link to="/booking-history" className="btn btn-outline" style={{ color: 'white', borderColor: 'white' }}>
                  My Bookings
                </Link>
                <Link to="/profile" className="btn btn-outline" style={{ color: 'white', borderColor: 'white' }}>
                  Profile
                </Link>
                <button onClick={handleLogout} className="btn btn-outline" style={{ color: 'white', borderColor: 'white' }}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline" style={{ color: 'white', borderColor: 'white' }}>
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;