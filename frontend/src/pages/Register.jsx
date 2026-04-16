import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      // Backend API call
      const res = await axios.post('http://localhost:5000/api/register', formData);
      
      alert(res.data.msg); 
      navigate('/login'); 
    } catch (err) {
      alert(err.response?.data?.msg || "Registration fail ho gaya!");
    }
  };

  return (
    <div className="login-container-new">
      <div className="login-box-modern">
        {/* Left Side: Art (Wahi design jo login mein tha) */}
        <div className="login-visual">
          <div className="visual-content">
            <h2>NoteMarket</h2>
            <p>Start your journey today and get 50 free credits! 🎁</p>
          </div>
          <div className="floating-paper-plane">🚀</div>
        </div>

        {/* Right Side: Register Form */}
        <div className="login-form-area">
          <form onSubmit={handleRegister}>
            <h3>Create Account</h3>
            <p className="form-subtitle">Join us to start buying and selling notes.</p>
            
            <div className="input-group-dynamic">
              <label>Full Name</label>
              <input 
                type="text" 
                name="name"
                placeholder="e.g John Doe" 
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group-dynamic">
              <label>Email Address</label>
              <input 
                type="email" 
                name="email"
                placeholder="e.g johndoe@example.com" 
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group-dynamic">
              <label>Password</label>
              <input 
                type="password" 
                name="password"
                placeholder="Choose a strong password" 
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="login-submit-dynamic">
              Create Account <span className="arrow-icon">→</span>
            </button>
            
            <p className="switch-auth">
              Already have an account? <Link to="/login">Login here</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;