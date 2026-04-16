import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { Link } from 'react-router-dom';

const Library = () => {
  const { user } = useContext(UserContext);

  // Filter out any potential null/undefined notes
  const myNotes = user?.unlockedNotes || [];

  return (
    <div className="library-container">
      <div className="library-header">
        <div className="header-text">
          <h1>My Library</h1>
          <p>You have unlocked <b>{myNotes.length}</b> premium study materials.</p>
        </div>
        {myNotes.length > 0 && (
          <Link to="/">
            <button className="add-more-btn">+ Get More Notes</button>
          </Link>
        )}
      </div>

      <div className="library-grid">
        {myNotes.length > 0 ? (
          myNotes.map((note, index) => (
            <div key={note.id || index} className="library-card">
              <div className="card-badge">Purchased</div>
              <div className="card-icon-container">
                <img src={note.thumbnail} alt="cover" className="lib-note-img" />
              </div>
              <div className="lib-card-info">
                <h3>{note.title}</h3>
                <p>By {note.author || "Expert Author"}</p>
                <div className="lib-card-actions">
                  <button className="view-btn">📖 Read Now</button>               
                </div>
              </div>
            </div>
          ))
        ) : (
         
          <div className="empty-library">
            <div className="empty-icon">📂</div>
            <h2>Your library is empty</h2>
            <p>Go to the Marketplace to unlock premium notes and start learning.</p>
            <Link to="/">
              <button className="go-to-market-btn">Explore Marketplace</button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Library;