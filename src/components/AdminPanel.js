// components/AdminPanel.js
import React, { useState } from 'react';
import Toast from './Toast';
import './AdminPanel.css';

const AdminPanel = ({ medicalFiles, onAddFile, onDeleteFile }) => {
  const [formData, setFormData] = useState({
    title: '',
    category: 'X-Ray',
    description: '',
    file: null
  });
  const [toast, setToast] = useState(null);

  const categories = ['X-Ray', 'MRI', 'CT Scan', 'Ultrasound', 'Lab Report', 'Prescription'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({ ...prev, file: e.target.files[0] }));
  };

  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const getFileType = (file) => {
    if (!file) return 'document';
    if (file.type.startsWith('image/')) return 'image';
    if (file.type === 'application/pdf') return 'pdf';
    if (file.type.startsWith('video/')) return 'video';
    return 'document';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      setToast({ message: 'Please enter a title', type: 'warning' });
      return;
    }
    
    if (!formData.file) {
      setToast({ message: 'Please select a file to upload', type: 'error' });
      return;
    }

    try {
      const fileDataB64 = await fileToBase64(formData.file);
      const fileType = getFileType(formData.file);
      
      const newFile = {
        id: Date.now().toString(),
        title: formData.title.trim(),
        category: formData.category,
        description: formData.description.trim(),
        fileType: fileType,
        fileName: formData.file.name,
        fileData: fileDataB64,
        fileUrl: fileType === 'image' ? fileDataB64 : fileDataB64,
        uploadedAt: new Date().toISOString()
      };
      
      onAddFile(newFile);
      setFormData({
        title: '',
        category: 'X-Ray',
        description: '',
        file: null
      });
      document.getElementById('fileUpload').value = '';
      setToast({ message: `✅ "${newFile.title}" uploaded successfully`, type: 'success' });
    } catch (err) {
      setToast({ message: 'Error reading file', type: 'error' });
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="admin-panel">
      <h3><i className="fas fa-upload"></i> Upload Medical File</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>File Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="e.g., Chest X-Ray March 2025"
            required
          />
        </div>
        
        <div className="form-group">
          <label>Category *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleInputChange}
            required
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        
        <div className="form-group">
          <label>Description (optional)</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows="2"
            placeholder="Additional clinical notes..."
          />
        </div>
        
        <div className="form-group">
          <label>Select File (image, PDF, video, or document)</label>
          <input
            type="file"
            id="fileUpload"
            onChange={handleFileChange}
            accept="image/*,application/pdf,video/*,.jpg,.png,.jpeg,.gif,.mp4,.mov"
            required
          />
        </div>
        
        <button type="submit" className="btn-primary">
          <i className="fas fa-cloud-upload-alt"></i> Upload & Save
        </button>
      </form>

      <div className="admin-list">
        <h4><i className="fas fa-database"></i> Manage Medical Files</h4>
        <div className="admin-items-container">
          {medicalFiles.length === 0 ? (
            <div className="empty-admin">No files yet. Upload your first medical file.</div>
          ) : (
            medicalFiles.map(file => (
              <div key={file.id} className="admin-item">
                <div className="admin-item-info">
                  <strong>{file.title}</strong>
                  <span className="admin-category">{file.category}</span>
                  <span className="admin-file-type">{file.fileType}</span>
                  <div className="admin-description">
                    {file.description ? file.description.substring(0, 50) : '—'}
                    {file.description && file.description.length > 50 ? '...' : ''}
                  </div>
                  <div className="admin-date">{formatDate(file.uploadedAt)}</div>
                </div>
                <div className="admin-actions">
                  <button
                    type="button"
                    className="btn-danger"
                    onClick={() => onDeleteFile(file.id)}
                  >
                    <i className="fas fa-trash-alt"></i> Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default AdminPanel;