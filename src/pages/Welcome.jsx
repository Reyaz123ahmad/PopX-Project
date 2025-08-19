
import React from 'react';

const Welcome = ({ onCreateAccount, onLogin }) => {
  return (
    <div className="page-container welcome-page">
      <div className="form-container">
        <div className="step-indicator">
          <div className="step-circle">1</div>
        </div>
        <h1>Welcome to PopX</h1>
        <p className="description">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, 
          sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        
        <div className="button-group">
          <button 
            className="btn btn-primary" 
            onClick={onCreateAccount}
          >
            Create Account
          </button>
          
          <button 
            className="btn btn-already-registered" 
            onClick={onLogin}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
