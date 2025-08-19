
import React, { useState } from 'react';
import InputField from '../components/InputField';

const CreateAccount = ({ onCreateAccount, onBack }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: null
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'radio' ? value === 'yes' : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreateAccount(formData);
  };

  return (
    <div className="page-container create-account-page">
      <div className="form-container">
        <h1>Create your PopX account</h1>
        
        <form onSubmit={handleSubmit}>
          <InputField
            label="Full Name"
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required={true}
            placeholder="Enter full name"
            
          />
          
          <InputField
            label="Phone Number"
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            required={true}
            placeholder="Enter phone number"
          />
          
          <InputField
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required={true}
            placeholder="Enter email address"
          />
          
          <InputField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required={true}
            placeholder="Enter password"
          />
          
          <InputField
            label="Company Name"
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            required={false}
            placeholder="Enter company name"
          />
          
          
            <label>
              Are you an agency?<span className="required-star">*</span>
            </label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={formData.isAgency === true}
                  onChange={handleChange}
                  required
                />
                <span>Yes</span>
              </label>
              
              <label className="radio-label">
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={formData.isAgency === false}
                  onChange={handleChange}
                  required
                />
                <span>No</span>
              </label>
            </div>
          
          
          <button type="submit" className="btn btn-primary">
            Create Account
          </button>
        </form>
        
        <button className="btn btn-back" onClick={onBack}>
          Back
        </button>
      </div>
    </div>
  );
};

export default CreateAccount;
