// components/PreviewModal.js
import React from 'react';
import './PreviewModal.css';

const PreviewModal = ({ file, onClose }) => {
  const getPreviewContent = () => {
    const fileUrl = file.fileUrl || (file.fileData ? file.fileData : '#');
    
    if (file.fileType === 'image') {
      return <img src={fileUrl} alt={file.title} className="preview-image" />;
    } else if (file.fileType === 'pdf') {
      return (
        <>
          <iframe src={fileUrl} title={file.title} className="preview-pdf" />
          <a href={fileUrl} download={file.fileName} className="btn-primary download-btn">
            Download PDF
          </a>
        </>
      );
    } else if (file.fileType === 'video') {
      return (
        <video controls autoPlay className="preview-video">
          <source src={fileUrl} type="video/mp4" />
          Your browser does not support video.
        </video>
      );
    } else {
      return (
        <div className="preview-document">
          <i className="fas fa-file-alt" style={{ fontSize: '4rem' }}></i>
          <p>Document preview not available.</p>
          <a href={fileUrl} download={file.fileName} className="btn-primary">
            Click to download
          </a>
        </div>
      );
    }
  };

  return (
    <div className="preview-modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h3>
          {file.title}
          <span className="modal-category">({file.category})</span>
        </h3>
        {file.description && <p className="modal-description">{file.description}</p>}
        <div className="modal-preview-container">
          {getPreviewContent()}
        </div>
      </div>
    </div>
  );
};

export default PreviewModal;