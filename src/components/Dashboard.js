import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  
  // Get current user data from localStorage
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

  const handleLogout = () => {
    // Remove current user from localStorage
    localStorage.removeItem('currentUser');
    
    // Redirect to login page
    navigate('/login');
  };

  return (
    <div className="dashboard">
      <h1>Welcome to Your Dashboard!</h1>
      <p>Hello, <strong>{currentUser.name || 'User'}</strong>! You have successfully logged in.</p>
      <p>Email: <strong>{currentUser.email}</strong></p>
      
      <div style={{ marginTop: '2rem' }}>
        <p>This is a protected route that can only be accessed by authenticated users.</p>
        <p>Your session is stored locally and will persist until you logout or clear your browser data.</p>
      </div>

      <button 
        onClick={handleLogout}
        className="logout-btn"
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
