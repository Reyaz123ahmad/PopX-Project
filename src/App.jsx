
import React, { useState } from 'react';
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import CreateAccount from './pages/CreateAccount';
import AccountSettings from './pages/AccountSettings';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('welcome');
  const [userData, setUserData] = useState(null);

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  const handleLogin = (data) => {
    setUserData(data);
    setCurrentPage('account-settings');
  };

  const handleCreateAccount = (data) => {
    setUserData(data);
    setCurrentPage('account-settings');
  };

  return (
    <div className="app">
      {currentPage === 'welcome' && (
        <Welcome 
          onCreateAccount={() => navigateTo('create-account')} 
          onLogin={() => navigateTo('login')} 
        />
      )}
      {currentPage === 'login' && (
        <Login 
          onLogin={handleLogin} 
          onBack={() => navigateTo('welcome')} 
        />
      )}
      {currentPage === 'create-account' && (
        <CreateAccount 
          onCreateAccount={handleCreateAccount} 
          onBack={() => navigateTo('welcome')} 
        />
      )}
      {currentPage === 'account-settings' && (
        <AccountSettings 
          userData={userData} 
          onBack={() => navigateTo('welcome')} 
        />
      )}
    </div>
  );
}

export default App;
