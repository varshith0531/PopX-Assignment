import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Welcome.css';

const Welcome = () => {
  return (
    <div className="welcome-container">
      
      <div className="welcome-content">
        <h1>Welcome to PopX</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        
        <div className="button-container">
          <Link to="/create-account" className="create-button">Create Account</Link>
          <Link to="/login" className="login-button">Already Registered? Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Welcome;