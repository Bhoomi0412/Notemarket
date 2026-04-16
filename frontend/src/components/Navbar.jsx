import React, { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

const Navbar = () => {
  // 1. Context se user aur setUser le lo (localStorage ki zaroorat nahi)
  const { user, setUser } = useContext(UserContext); 
  const navigate = useNavigate();

  const handleLogout = () => {
    // 2. Clear all storage keys
    localStorage.removeItem('nm_user');
    localStorage.removeItem('nm_token');
    
    // 3. Context state ko null karo taaki Navbar turant update ho jaye
    setUser(null); 
    
    // 4. Redirect to home or login
    navigate('/'); 
  };

  return (
    <nav className="dynamic-navbar">
      <div className="nav-container">
        
        {/* --- Logo Section --- */}
        <Link to="/" className="nav-logo">
          <div className="logo-icon">
            <div className="book-shape">
              <div className="line"></div>
              <div className="line"></div>
            </div>
            <div className="sparkle"></div>
          </div>
          <span className="logo-text">Note<span>Market</span></span>
        </Link>

        {/* --- Navigation Menu --- */}
        <div className="nav-menu">
          <NavLink to="/" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
            Marketplace
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
            Dashboard
          </NavLink>
          <NavLink to="/library" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
            My Library
          </NavLink>
        </div>

        {/* --- Right Actions (Credits & Buttons) --- */}
        <div className="nav-actions">
          
          {/* Credits Display - Sirf logged in user ko dikhega */}
          {user && (
            <div className="dynamic-balance">
              <div className="balance-label">CREDITS</div>
              <div className="balance-value">{user?.credits || 0}</div>
            </div>
          )}

          <div className="nav-buttons">
            {/* 5. AGAR USER HAI TO LOGOUT DIKHAO, NAHI TO LOGIN */}
            {user ? (
              <div className="user-logged-in-area" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <span className="user-greeting" style={{ color: 'white', fontSize: '0.9rem' }}>
                  Hi, {user.name.split(' ')[0]}
                </span>
                <button className="logout-nav-btn" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login">
                <button className="login-nav-btn">Login</button>
              </Link>
            )}
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;