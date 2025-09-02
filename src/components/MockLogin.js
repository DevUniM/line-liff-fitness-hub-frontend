import React, { useState } from 'react';

const MockLogin = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // In a real app, this would involve API calls to authenticate
    // For mock-up, any non-empty username/password will 


be considered successful.
    if (username && password) {
      console.log("Mock Login Successful!");
      onLoginSuccess(username); // Pass a dummy user identifier
    } else {
      alert("Please enter both username and password.");
    }
  };

  return (
    <div className="mock-login-container">
      <h2>Mock Login</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default MockLogin;


