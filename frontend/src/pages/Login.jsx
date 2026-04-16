import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { UserContext } from '../context/UserContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/login', { email, password });
      
      const { token, user } = res.data;
      localStorage.setItem('nm_token', token);
      localStorage.setItem('nm_user', JSON.stringify(user));
      
      setUser(user);
      alert(`Welcome back, ${user.name}!`);
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.msg || "Login failed!");
    }
  };

  return (
    <div className="login-container-new">
      <div className="login-box-modern">
        <div className="login-visual">
          <div className="visual-content">
            <h2>NoteMarket</h2>
            <p>Join the community of 5000+ students sharing knowledge.</p>
          </div>
          <div className="floating-paper-plane">✈️</div>
        </div>
        <div className="login-form-area">
          <form onSubmit={handleLogin}>
            <h3>Welcome Back!</h3>
            <div className="input-group-dynamic">
              <label>Email Address</label>
              <input type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="input-group-dynamic">
              <label>Password</label>
              <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="login-submit-dynamic">Get Started →</button>
            <p style={{marginTop: '15px'}}>New user? <Link to="/register">Register here</Link></p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;