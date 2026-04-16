import React, { useState, useRef, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { UserContext } from '../context/UserContext'; // 1. Context import kiya

const Dashboard = () => {
  const navigate = useNavigate();
  // 2. Context se user aur setUser nikal liya
  const { user, setUser } = useContext(UserContext); 
  
  const [activeTab, setActiveTab] = useState('notes');
  const [showScanner, setShowScanner] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // User ID fallback logic
  const displayID = user?.id || (user?._id ? `NM-${user._id.slice(-4)}` : 'NM-0000');
  const initial = user?.name ? user.name[0].toUpperCase() : 'U';

  const [notes, setNotes] = useState([
    { id: 1, title: 'MERN Stack Dev (Spring 2026)', date: '2026-04-10', purchases: 15, rating: '4.8' },
    { id: 2, title: 'Calculus III Formulas', date: '2026-04-12', purchases: 8, rating: '4.5' }
  ]);

  const fileInputRef = useRef(null);
  const chartData = [
    { date: 'Apr 09', earnings: 200 }, 
    { date: 'Apr 11', earnings: 450 }, 
    { date: 'Apr 14', earnings: 300 }, 
    { date: 'Apr 18', earnings: 900 }
  ];

  const handleLogout = () => {
    localStorage.removeItem('nm_user');
    localStorage.removeItem('nm_token');
    setUser(null); // Context clear kiya
    navigate('/login');
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const newNote = {
        id: notes.length + 1,
        title: file.name.split('.')[0],
        date: new Date().toISOString().split('T')[0],
        purchases: 0, rating: '0.0'
      };
      setNotes([newNote, ...notes]);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  return (
    <div className="dashboard-layout">
      {/* --- Scanner Modal --- */}
      {showScanner && (
        <div className="modal-overlay" onClick={() => setShowScanner(false)}>
          <div className="scanner-card" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setShowScanner(false)}>×</button>
            <div className="scanner-header">
              <h3>UPI Scanner</h3>
              <p>Scan to withdraw to {user?.name}'s wallet</p>
            </div>
            <div className="qr-placeholder">
                <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=NM-Withdraw-${displayID}`} alt="QR" />
                <div className="scan-line"></div>
            </div>
            <button className="upload-btn" style={{width: '100%'}} onClick={() => setShowScanner(false)}>Verify Transaction</button>
          </div>
        </div>
      )}

      {/* --- Success Toast --- */}
      {showToast && (
        <div className="toast-card">
          <div className="toast-icon">✅</div>
          <div className="toast-content">
            <h4>File Added!</h4>
            <p>Your document has been published.</p>
          </div>
          <div className="toast-progress-bar"></div>
        </div>
      )}

      {/* --- Sidebar Navigation --- */}
      <aside className="dashboard-sidebar">
          <div className="user-profile-section">
             <div className="avatar-circle">
                 {initial}
             </div>
             <div className="user-info-text">
                 <h4>{user?.name || "User"}</h4>
                 <code className="user-id-badge">{displayID}</code>
             </div>
          </div>
          
          <nav className="side-nav">
             <div className={`side-link ${activeTab === 'notes' ? 'active' : ''}`} onClick={() => setActiveTab('notes')}>📄 My Notes</div>
             <div className={`side-link ${activeTab === 'earnings' ? 'active' : ''}`} onClick={() => setActiveTab('earnings')}>💰 Earnings</div>
             <div className={`side-link ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>⚙️ Settings</div>
          </nav>
          
          <button className="logout-btn" onClick={handleLogout}>🚪 Logout</button>
      </aside>

      <main className="dashboard-main">
        {/* --- MY NOTES --- */}
        {activeTab === 'notes' && (
          <div className="section-container">
            <header className="dashboard-header">
              <div>
                <h1>My Published Notes</h1>
                <p className="subtitle">Track sales and manage your documents.</p>
              </div>
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} style={{ display: 'none' }} />
              <button className="upload-btn" onClick={() => fileInputRef.current.click()}>+ New Upload</button>
            </header>

            <div className="table-card-modern">
              <table className="note-table">
                <thead>
                  <tr><th>Document Details</th><th>Date</th><th>Sales</th><th>Rating</th></tr>
                </thead>
                <tbody>
                  {notes.map((note) => (
                    <tr key={note.id}>
                      <td className="note-title-cell">
                        <div className="file-icon-box">DOC</div>
                        {note.title}
                      </td>
                      <td>{note.date}</td>
                      <td className="sales-highlight">{note.purchases} sales</td>
                      <td><span className="rating-pill">{note.rating} ★</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* --- EARNINGS --- */}
        {activeTab === 'earnings' && (
          <div className="section-container">
            <div className="payout-banner-premium">
                <div className="payout-text">
                    <span>Available Balance</span>
                    <h2>{user?.credits || 0} Credits</h2>
                </div>
                <button className="withdraw-glow-btn" onClick={() => setShowScanner(true)}>Withdraw via Scanner</button>
            </div>
            <section className="stats-container">
              <h3>Revenue Analytics</h3>
              <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={true} stroke="#f1f5f9" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="earnings" stroke="#2563eb" strokeWidth={4} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </section>
          </div>
        )}

        {/* --- SETTINGS --- */}
        {activeTab === 'settings' && (
          <div className="section-container settings-view">
            <div className="settings-header-box">
                <div className="big-avatar-ring">{initial}</div>
                <h2>Profile Settings</h2>
                <code>Account ID: {displayID}</code>
            </div>
            <div className="settings-card-modern">
              <div className="input-row">
                <div className="filter-group">
                    <h5>Full Name</h5>
                    <input className="filter-input" value={user?.name || ""} readOnly />
                </div>
                <div className="filter-group">
                    <h5>Member ID</h5>
                    <input className="filter-input" value={displayID} disabled />
                </div>
              </div>
              <div className="filter-group">
                <h5>Email Address</h5>
                <input className="filter-input" value={user?.email || ""} readOnly />
              </div>
              <button className="upload-btn" style={{width: '100%', marginTop: '10px'}} onClick={() => alert("Settings are synced with your NoteMarket account!")}>Refresh Profile</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;