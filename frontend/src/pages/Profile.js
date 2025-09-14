import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  
  // Profile form
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    phone: user?.phone || ''
  });
  
  // Password form
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  const [errors, setErrors] = useState({});

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileForm(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateProfileForm = () => {
    const newErrors = {};

    if (!profileForm.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (profileForm.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (profileForm.phone && !/^[0-9]{10}$/.test(profileForm.phone)) {
      newErrors.phone = 'Phone number must be 10 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePasswordForm = () => {
    const newErrors = {};

    if (!passwordForm.currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    }

    if (!passwordForm.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (passwordForm.newPassword.length < 6) {
      newErrors.newPassword = 'New password must be at least 6 characters';
    }

    if (!passwordForm.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your new password';
    } else if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateProfileForm()) {
      return;
    }

    setLoading(true);
    
    try {
      const axios = require('axios');
      const response = await axios.put('/api/users/profile', profileForm);
      
      if (response.data.success) {
        updateUser(response.data.data.user);
        toast.success('Profile updated successfully');
      } else {
        toast.error(response.data.message || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Profile update error:', error);
      toast.error('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    
    if (!validatePasswordForm()) {
      return;
    }

    setLoading(true);
    
    try {
      const axios = require('axios');
      const response = await axios.put('/api/users/change-password', {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword
      });
      
      if (response.data.success) {
        toast.success('Password changed successfully');
        setPasswordForm({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
      } else {
        toast.error(response.data.message || 'Failed to change password');
      }
    } catch (error) {
      console.error('Password change error:', error);
      toast.error(error.response?.data?.message || 'Failed to change password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    const password = window.prompt('Please enter your password to confirm account deletion:');
    
    if (!password) {
      return;
    }

    if (!window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      return;
    }

    setLoading(true);
    
    try {
      const axios = require('axios');
      const response = await axios.delete('/api/users/account', {
        data: { password }
      });
      
      if (response.data.success) {
        toast.success('Account deleted successfully');
        // The logout will be handled by the auth context
      } else {
        toast.error(response.data.message || 'Failed to delete account');
      }
    } catch (error) {
      console.error('Account deletion error:', error);
      toast.error(error.response?.data?.message || 'Failed to delete account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div style={{ maxWidth: '800px', margin: '50px auto' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>
          My Profile
        </h1>

        <div className="card">
          <div className="card-header">
            <div className="d-flex gap-3">
              <button
                onClick={() => setActiveTab('profile')}
                className={`btn ${activeTab === 'profile' ? 'btn-primary' : 'btn-outline'}`}
              >
                Profile Information
              </button>
              <button
                onClick={() => setActiveTab('password')}
                className={`btn ${activeTab === 'password' ? 'btn-primary' : 'btn-outline'}`}
              >
                Change Password
              </button>
              <button
                onClick={() => setActiveTab('account')}
                className={`btn ${activeTab === 'account' ? 'btn-primary' : 'btn-outline'}`}
              >
                Account Settings
              </button>
            </div>
          </div>

          <div className="card-body">
            {activeTab === 'profile' && (
              <div>
                <h3 style={{ marginBottom: '1.5rem' }}>Profile Information</h3>
                <form onSubmit={handleProfileSubmit}>
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={profileForm.name}
                      onChange={handleProfileChange}
                      className={`form-control ${errors.name ? 'error' : ''}`}
                      disabled={loading}
                    />
                    {errors.name && (
                      <div className="error-message">{errors.name}</div>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      value={user?.email || ''}
                      className="form-control"
                      disabled
                      style={{ backgroundColor: '#f8f9fa' }}
                    />
                    <small className="text-muted">Email cannot be changed</small>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={profileForm.phone}
                      onChange={handleProfileChange}
                      className={`form-control ${errors.phone ? 'error' : ''}`}
                      placeholder="Enter your phone number"
                      disabled={loading}
                    />
                    {errors.phone && (
                      <div className="error-message">{errors.phone}</div>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? 'Updating...' : 'Update Profile'}
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'password' && (
              <div>
                <h3 style={{ marginBottom: '1.5rem' }}>Change Password</h3>
                <form onSubmit={handlePasswordSubmit}>
                  <div className="form-group">
                    <label className="form-label">Current Password</label>
                    <input
                      type="password"
                      name="currentPassword"
                      value={passwordForm.currentPassword}
                      onChange={handlePasswordChange}
                      className={`form-control ${errors.currentPassword ? 'error' : ''}`}
                      disabled={loading}
                    />
                    {errors.currentPassword && (
                      <div className="error-message">{errors.currentPassword}</div>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">New Password</label>
                    <input
                      type="password"
                      name="newPassword"
                      value={passwordForm.newPassword}
                      onChange={handlePasswordChange}
                      className={`form-control ${errors.newPassword ? 'error' : ''}`}
                      disabled={loading}
                    />
                    {errors.newPassword && (
                      <div className="error-message">{errors.newPassword}</div>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Confirm New Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={passwordForm.confirmPassword}
                      onChange={handlePasswordChange}
                      className={`form-control ${errors.confirmPassword ? 'error' : ''}`}
                      disabled={loading}
                    />
                    {errors.confirmPassword && (
                      <div className="error-message">{errors.confirmPassword}</div>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? 'Changing Password...' : 'Change Password'}
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'account' && (
              <div>
                <h3 style={{ marginBottom: '1.5rem' }}>Account Settings</h3>
                
                <div className="mb-4">
                  <h4>Account Information</h4>
                  <p><strong>Member since:</strong> {new Date(user?.created_at).toLocaleDateString()}</p>
                  <p><strong>Last updated:</strong> {new Date(user?.updated_at).toLocaleDateString()}</p>
                </div>

                <div className="mb-4">
                  <h4>Danger Zone</h4>
                  <div className="card" style={{ border: '2px solid #dc3545' }}>
                    <div className="card-body">
                      <h5 style={{ color: '#dc3545' }}>Delete Account</h5>
                      <p className="text-muted">
                        Once you delete your account, there is no going back. 
                        All your bookings and data will be permanently deleted.
                      </p>
                      <button
                        onClick={handleDeleteAccount}
                        className="btn btn-danger"
                        disabled={loading}
                      >
                        {loading ? 'Deleting...' : 'Delete Account'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;