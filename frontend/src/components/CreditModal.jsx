import React from 'react';

const CreditModal = ({ onClose }) => {
  const packages = [
    { credits: 10, price: '$5' },
    { credits: 20, price: '$10' },
    { credits: 50, price: '$20' },
  ];

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <header>
          <h2>Credit Packages</h2>
          <button onClick={onClose} className="close-btn">&times;</button>
        </header>
        <div className="package-list">
          {packages.map((pkg, index) => (
            <div key={index} className="package-option">
              <span>{pkg.credits} Credits</span>
              <button>for {pkg.price}</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CreditModal;