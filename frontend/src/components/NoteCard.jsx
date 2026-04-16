import React from 'react';

const NoteCard = ({ title, credits }) => {
  return (
    <div className="note-card">
      <div className="preview-box">Preview</div>
      <div className="card-content">
        <h4>{title}</h4>
        <button className="unlock-btn">
          Unlock {credits} Credits
        </button>
      </div>
    </div>
  );
};

export default NoteCard;