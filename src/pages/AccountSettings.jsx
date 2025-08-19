
import React, { useState } from 'react';

const AccountSettings = ({ userData, onBack }) => {
  const [profileImage, setProfileImage] = useState(null);

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setProfileImage(event.target.result);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  return (
    <div className="page-container account-settings-page">
      <div className="account-header">
        <h1>Account Settings</h1>
      </div>
      
      <div className="account-content">
        <div className="profile-section">
          <div className="profile-image-container">
            <div className="profile-image">
              {profileImage ? (
                <img src={profileImage} alt="Profile" />
              ) : (
                <div className="profile-placeholder">
                  {userData?.fullName?.charAt(0) || 'U'}
                </div>
              )}
            </div> 
              <label htmlFor="profile-upload" className="camera-icon">
                <span className="camera-symbol">📷</span>
                <input
                  id="profile-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ display: 'none' }}
                />
              </label>
            
          </div>
          
          <div className="profile-info">
            <h2>{userData?.fullName || 'User Name'}</h2>
            <p>{userData?.email || 'user@example.com'}</p>
          </div>
        </div>
        
        <p className="description">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, 
          sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
        </p>
        
        <div className="dashed-line"></div>
        
        <button className="btn btn-back" onClick={onBack}>
          Back to Welcome
        </button>
      </div>
    </div>
  );
};

export default AccountSettings;
