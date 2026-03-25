// components/Gallery.js
import React, { useState } from 'react';
import FileCard from './FileCard';
import PreviewModal from './PreviewModal';
import './Gallery.css';

const Gallery = ({ medicalFiles }) => {
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

  const categories = ['X-Ray', 'MRI', 'CT Scan', 'Ultrasound', 'Lab Report', 'Prescription'];

  const filteredFiles = medicalFiles.filter(file => {
    const matchesCategory = categoryFilter === 'all' || file.category === categoryFilter;
    const matchesSearch = file.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (file.description && file.description.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="gallery-view">
      <div className="filter-bar">
        <select
          className="filter-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <input
          type="text"
          className="search-box"
          placeholder="🔍 Search by title or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="gallery-grid">
        {filteredFiles.length === 0 ? (
          <div className="empty-gallery">
            <i className="fas fa-folder-open fa-3x"></i>
            <p>No medical files found. Switch to Admin to upload.</p>
          </div>
        ) : (
          filteredFiles.map(file => (
            <FileCard
              key={file.id}
              file={file}
              onClick={() => setSelectedFile(file)}
            />
          ))
        )}
      </div>

      {selectedFile && (
        <PreviewModal
          file={selectedFile}
          onClose={() => setSelectedFile(null)}
        />
      )}
    </div>
  );
};

export default Gallery;