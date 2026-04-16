import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (name) {
      // Fake Login: local storage mein user set karna
      localStorage.setItem('user', JSON.stringify({ name, id: "NM-" + Math.floor(Math.random() * 9000 + 1000) }));
      navigate('/dashboard');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome to <span>NoteMarket</span></h2>
        <p>Login to manage your notes and earnings</p>
        <form onSubmit={handleLogin}>
          <input 
            type="text" 
            placeholder="Enter your Full Name" 
            className="filter-input" 
            onChange={(e) => setName(e.target.value)} 
            required 
          />
          <button type="submit" className="upload-btn" style={{width: '100%'}}>Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;