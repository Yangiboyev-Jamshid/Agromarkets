import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

// Import pages
import FarmerPage from './pages/FarmerPage';
import BuyerPage from './pages/BuyerPage';
import ProcessorPage from './pages/ProcessorPage';
import AdminPage from './pages/AdminPage';
import LoginPage from './pages/Login';
import AgromarketWebsite from './pages/Agromarket';

// Main App Component
const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (user) => {
    setCurrentUser(user);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  // If logged in as admin, show admin dashboard
  if (currentUser && currentUser.role === 'admin') {
    return <AdminPage user={currentUser} onLogout={handleLogout} />;
  }

  // If logged in as farmer, show farmer page
  if (currentUser && currentUser.role === 'farmer') {
    return <FarmerPage user={currentUser} onLogout={handleLogout} />;
  }

  // If logged in as buyer, show buyer page
  if (currentUser && currentUser.role === 'buyer') {
    return <BuyerPage user={currentUser} onLogout={handleLogout} />;
  }

  // If logged in as processor, show processor page
  if (currentUser && currentUser.role === 'processor') {
    return <ProcessorPage user={currentUser} onLogout={handleLogout} />;
  }

  // Show website and login modal
  return (
    <>
      <AnimatePresence>
        {showLogin && (
          <LoginPage
            onClose={() => setShowLogin(false)}
            onSwitchToRegister={() => {
              setShowLogin(false);
            }}
            onLogin={handleLogin}
          />
        )}
      </AnimatePresence>

      <AgromarketWebsite onShowLogin={() => setShowLogin(true)} currentUser={currentUser} />
    </>
  );
};

export default App;
