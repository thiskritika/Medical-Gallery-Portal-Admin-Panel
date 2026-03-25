// components/FileCard.js
import React from 'react';
import './FileCard.css';

const FileCard = ({ file, onClick }) => {
  const getPreviewIcon = () => {
    if (file.fileType === 'image' && file.fileUrl) {
      return (
        <img 
          src={file.fileUrl} 
          alt={file.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }}
        />
      );
    } else if (file.fileType === 'pdf') {
      return <i className="fas fa-file-pdf" style={{ fontSize: '3rem', color: '#c44536' }}></i>;
    } else if (file.fileType === 'video') {
      return <i className="fas fa-video" style={{ fontSize: '3rem', color: '#2c7da0' }}></i>;
    } else {
      return <i className="fas fa-file-alt" style={{ fontSize: '3rem' }}></i>;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="file-card" onClick={onClick}>
      <div className="card-preview">
        {getPreviewIcon()}
        <span className="file-type-badge">
          {file.fileType ? file.fileType.toUpperCase() : 'FILE'}
        </span>
      </div>
      <div className="card-info">
        <div className="card-title">{file.title}</div>
        <span className="card-category">
          <i className="fas fa-tag"></i> {file.category}
        </span>
        <div className="card-meta">
          <span>
            <i className="far fa-calendar-alt"></i> {formatDate(file.uploadedAt)}
          </span>
          <span>
            <i className="fas fa-download"></i> {file.fileName || 'file'}
          </span>
        </div>
        {file.description && (
          <p className="card-description">
            {file.description.substring(0, 70)}
            {file.description.length > 70 ? '...' : ''}
          </p>
        )}
      </div>
    </div>
  );
};

export default FileCard;