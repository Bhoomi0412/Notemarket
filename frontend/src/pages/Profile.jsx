import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';

const Profile = () => {
  const { user } = useContext(UserContext);

  // Avatar ke liye initial nikalna (e.g., Bhoomi -> B)
  const getInitial = (name) => {
    return name ? name.charAt(0).toUpperCase() : 'U';
  };

  return (
    <div className="profile-container" style={{ padding: '40px', color: 'white' }}>
      <div className="profile-card" style={{ 
        background: '#1e293b', 
        borderRadius: '20px', 
        padding: '30px', 
        maxWidth: '600px', 
        margin: '0 auto',
        boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
        textAlign: 'center' 
      }}>
        
        {/* --- Dynamic Avatar --- */}
        <div className="avatar-circle" style={{
          width: '100px',
          height: '100px',
          background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '40px',
          fontWeight: 'bold',
          margin: '0 auto 20px',
          border: '4px solid #334155'
        }}>
          {getInitial(user?.name)}
        </div>

        {/* --- User Details --- */}
        <h2 style={{ fontSize: '24px', marginBottom: '5px' }}>{user?.name || 'User Name'}</h2>
        <p style={{ color: '#94a3b8', marginBottom: '30px' }}>{user?.email}</p>

        <div className="stats-row" style={{ display: 'flex', justifyContent: 'center', gap: '40px', borderTop: '1px solid #334155', paddingTop: '20px' }}>
          <div className="stat-item">
            <h4 style={{ margin: '0', color: '#94a3b8' }}>Credits</h4>
            <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#fbbf24' }}>💰 {user?.credits || 0}</p>
          </div>
          <div className="stat-item">
            <h4 style={{ margin: '0', color: '#94a3b8' }}>Notes Unlocked</h4>
            <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#38bdf8' }}>📚 {user?.unlockedNotes?.length || 0}</p>
          </div>
        </div>

        {/* --- Settings Section --- */}
        <div className="settings-options" style={{ marginTop: '30px', textAlign: 'left' }}>
          <h3 style={{ fontSize: '18px', borderBottom: '1px solid #334155', paddingBottom: '10px' }}>Account Settings</h3>
          
          <div className="setting-row" style={{ padding: '15px 0', display: 'flex', justifyContent: 'space-between' }}>
            <span>Account Type</span>
            <span style={{ color: '#10b981' }}>Student / Premium</span>
          </div>
          
          <div className="setting-row" style={{ padding: '15px 0', display: 'flex', justifyContent: 'space-between' }}>
            <span>Email Notifications</span>
            <input type="checkbox" defaultChecked />
          </div>

          <button style={{
            width: '100%',
            padding: '12px',
            background: '#334155',
            border: 'none',
            borderRadius: '8px',
            color: 'white',
            marginTop: '20px',
            cursor: 'pointer'
          }}>
            Edit Profile Info
          </button>
        </div>

      </div>
    </div>
  );
};

export default Profile;