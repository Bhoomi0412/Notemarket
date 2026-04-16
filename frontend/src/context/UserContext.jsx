import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('nm_user')) || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      if (user?.email) {
        try {
          const res = await axios.get(`http://localhost:5000/api/user/${user.email}`);
          if (res.data) {
            setUser(res.data);
            localStorage.setItem('nm_user', JSON.stringify(res.data));
          }
        } catch (e) { console.log("Offline mode"); }
      }
      setLoading(false); // Ye screen ko unlock karega
    };
    fetchUserData();
  }, []);

  const syncWithCloud = async (updatedUser) => {
    try {
      await axios.post('http://localhost:5000/api/sync', updatedUser);
      localStorage.setItem('nm_user', JSON.stringify(updatedUser));
    } catch (e) { console.log("Sync error"); }
  };

  const addCredits = (amount) => {
    const updated = { ...user, credits: (user?.credits || 0) + amount };
    setUser(updated);
    syncWithCloud(updated);
  };

  const unlockNote = (note) => {
    if (!user) return alert("Login Karo!");
    if (user.unlockedNotes?.some(un => un.id === note.id)) return alert("Already Unlocked!");
    if (user.credits >= note.price) {
      const updated = { ...user, credits: user.credits - note.price, unlockedNotes: [...(user.unlockedNotes || []), note] };
      setUser(updated);
      syncWithCloud(updated);
      alert("Note Unlocked! 🎉");
    } else { alert("Credits kam hain!"); }
  };

  return (
    <UserContext.Provider value={{ user, setUser, addCredits, unlockNote }}>
      {!loading ? children : <div style={{textAlign:'center', marginTop:'20%'}}>Connecting... 🚀</div>}
    </UserContext.Provider>
  );
};