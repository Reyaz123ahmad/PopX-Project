
import React, { useState } from 'react';
import InputField from '../components/InputField';

const Login = ({ onLogin, onBack }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(formData);
  };

  return (
    <div className="page-container login-page">
      <div className="form-container">
        <h1>Sign in to your PopX account</h1>
        <p className="description">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, 
          sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        
        <form onSubmit={handleSubmit}>
          <InputField
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required={false}
            placeholder="Enter email address"
          />
          
          <InputField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required={false}
            placeholder="Enter password"
          />
          
          <button type="submit" className="btn btn-login">
            Login
          </button>
        </form>
        
        <button className="btn btn-back" onClick={onBack}>
          Back
        </button>
      </div>
    </div>
  );
};

export default Login;
