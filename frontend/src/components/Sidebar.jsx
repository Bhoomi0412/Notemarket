import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { name: 'My Notes', path: '/dashboard', icon: '📄' },
    { name: 'Earnings', path: '/profile', icon: '💰' },
    // { name: 'Moderation', path: '/admin', icon: '⚖️' },
    { name: 'Settings', path: '/settings', icon: '⚙️' },
  ];

  return (
    <div className="sidebar">
      {menuItems.map((item) => (
        <Link 
          key={item.path} 
          to={item.path} 
          className={location.pathname === item.path ? 'active' : ''}
        >
          <span>{item.icon}</span> {item.name}
        </Link>
      ))}
    </div>
  );
};

export default Sidebar;