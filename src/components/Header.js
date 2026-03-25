// components/Header.js
import React from 'react';
import './Header.css';

const Header = ({ activeTab, setActiveTab }) => {
  return (
    <div className="portal-header">
      <div className="logo-area">
        <h1>
          <i className="fas fa-notes-medical"></i> MediGallery
        </h1>
        <p>Secure medical records • imaging • reports</p>
      </div>
      <div className="tab-buttons">
        <button
          className={`tab-btn ${activeTab === 'gallery' ? 'active' : ''}`}
          onClick={() => setActiveTab('gallery')}
        >
          <i className="fas fa-images"></i> Gallery
        </button>
        <button
          className={`tab-btn ${activeTab === 'admin' ? 'active' : ''}`}
          onClick={() => setActiveTab('admin')}
        >
          <i className="fas fa-user-shield"></i> Admin Panel
        </button>
      </div>
    </div>
  );
};

export default Header;