import React, { useState, useContext, useEffect } from 'react';
import { UserContext } from '../context/UserContext'; 

const Home = () => {
  const { user, addCredits, unlockNote } = useContext(UserContext); 
  
  const maxLimit = Math.max(user?.credits || 0, 100); 

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    courseCode: '',
    university: '',
    maxPrice: user?.credits || 100, 
  });

  // 1. Fetch function with Image Fix
  const fetchNotes = async (query = "Programming") => {
    setLoading(true);
    try {
      const res = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=10`);
      const data = await res.json();
      if (data.items) {
        const formatted = data.items.map(item => {
          // Google API ki image ko secure (https) banana
          const rawImg = item.volumeInfo.imageLinks?.thumbnail;
          const secureImg = rawImg ? rawImg.replace('http://', 'https://') : null;

          return {
            _id: item.id,
            id: item.id,
            title: item.volumeInfo.title,
            author: item.volumeInfo.authors?.[0] || "Unknown",
            // Fallback professional image agar thumbnail na mile
            thumbnail: secureImg || "https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=300&auto=format&fit=crop",
            price: Math.floor(Math.random() * 20) + 5 
          };
        });
        setNotes(formatted);
      } else {
        throw new Error("No notes found");
      }
    } catch (e) { 
      console.log("Showing fallback notes");
      setNotes([
        { 
          id: '1', title: 'MERN Stack Guide', author: 'Bhoomi Arora', price: 10, 
          thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=300&auto=format&fit=crop' 
        },
        { 
          id: '2', title: 'React Hooks Masterclass', author: 'NoteMarket', price: 15, 
          thumbnail: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=300&auto=format&fit=crop' 
        },
      ]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  useEffect(() => {
    if (user?.credits) {
      setFilters(prev => ({ ...prev, maxPrice: user.credits }));
    }
  }, [user?.credits]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleApplyFilters = () => {
    fetchNotes(filters.courseCode || "Education");
  };

  return (
    <div className="home-layout">
      {/* Sidebar Filters */}
      <aside className="filters-sidebar">
        <div className="sidebar-header">
          <h3>Filter by</h3>
          <button className="reset-btn" onClick={() => {
            setFilters({courseCode:'', university:'', maxPrice: user?.credits || 0});
            fetchNotes();
          }}>
            Clear All
          </button>
        </div>

        <div className="filter-group">
          <h5>Topic / Course Code</h5>
          <input name="courseCode" value={filters.courseCode} placeholder="e.g. CS101" className="filter-input" onChange={handleInputChange} />
        </div>

        <div className="filter-group">
          <h5>Price Range <span>({filters.maxPrice} Credits)</span></h5>
          <div className="slider-container">
              <input 
               type="range" 
               name="maxPrice"
               min="0" 
               max={maxLimit} 
               value={filters.maxPrice}
               className="price-slider" 
               onChange={handleInputChange}
             />
             <div className="balance-marker" style={{ left: `${((user?.credits || 0) / maxLimit) * 100}%` }}></div>
          </div>
          <div className="price-labels">
            <span>0</span>
            <span>{maxLimit}</span>
          </div>
          {(user?.credits || 0) > 0 && filters.maxPrice >= user.credits && (
            <p className="limit-warning">Max balance reached!</p>
          )}
        </div>

        <button className="apply-filters-btn" onClick={handleApplyFilters}>Apply Search</button>
      </aside>

      <main className="main-content">
        <div className="promo-banner">
          <div className="banner-text">
            <h3>Need more credits? 💰</h3>
            <p>Your Balance: <strong>{user?.credits || 0} Credits</strong></p>
          </div>
          <button className="add-credit-btn" onClick={() => addCredits(50)}>+ Add 50 Credits</button>
        </div>

        <div className="cards-container">
          <div className="container-header">
            <h2>Featured Study Notes</h2>
          </div>

          {loading ? (
            <div className="loader">Connecting to NoteMarket Cloud... 🚀</div>
          ) : (
            <div className="notes-grid">
              {notes.filter(n => n.price <= Number(filters.maxPrice)).map(note => {
                
                const isUnlocked = user?.unlockedNotes?.some(un => un.id === note.id || un._id === note.id);

                return (
                  <div key={note.id} className="note-card-modern">
                    <div className="note-image">
                      {/* Image tag with object-fit logic */}
                      <img 
                        src={note.thumbnail} 
                        alt="cover" 
                        style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '8px 8px 0 0' }}
                      />
                      <div className="note-type-badge">PDF</div>
                    </div>
                    <div className="note-details">
                      <h3>{note.title}</h3>
                      <p className="note-author">By {note.author}</p>
                      <div className="note-footer">
                        <span className="note-price">💰 {note.price}</span>
                        
                        {/* Green Unlocked Button Logic */}
                        {isUnlocked ? (
                          <button 
                            className="unlocked-badge" 
                            style={{ background: '#10b981', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'default', fontWeight: 'bold' }}
                          >
                            ✔ Unlocked
                          </button>
                        ) : (
                          <button 
                            className="buy-btn" 
                            onClick={() => unlockNote(note)}
                            disabled={user?.credits < note.price}
                          >
                            {user?.credits < note.price ? "No Credits" : "Unlock"}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Home;