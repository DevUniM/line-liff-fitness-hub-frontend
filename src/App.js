import React, { useState } from 'react';
import WorkoutTemplates from './components/WorkoutTemplates';
import MockLogin from './components/MockLogin';
import './App.css'; // Assuming you have some basic CSS

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const handleLoginSuccess = (username) => {
    setIsLoggedIn(true);
    setCurrentUser(username);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>LINE LIFF Fitness Hub (Mock-up)</h1>
        {isLoggedIn && (
          <div className="user-info">
            <span>Welcome, {currentUser}!</span>
            <button onClick={handleLogout}>Logout</button>
          </div>
        )}
      </header>
      <main>
        {!isLoggedIn ? (
          <MockLogin onLoginSuccess={handleLoginSuccess} />
        ) : (
          <WorkoutTemplates />
        )}
      </main>
    </div>
  );
}

export default App;


