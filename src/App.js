// App.js
import React, { useState, useEffect } from 'react';
import './App.css';
import AdminPanel from './components/AdminPanel';
import Gallery from './components/Gallery';
import Header from './components/Header';

function App() {
  const [activeTab, setActiveTab] = useState('admin');
  const [medicalFiles, setMedicalFiles] = useState([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('medical_gallery_files');
    if (stored) {
      setMedicalFiles(JSON.parse(stored));
    } else {
      // Demo seed data
      const demoData = [
        { 
          id: '1', 
          title: 'Chest X-Ray (PA View)', 
          category: 'X-Ray', 
          description: 'Annual checkup, clear lungs', 
          fileType: 'image', 
          fileName: 'demo_xray.jpg', 
          fileUrl: 'https://placehold.co/600x400/e9f0f5/2c7da0?text=X-Ray+Sample',
          uploadedAt: new Date().toISOString()
        },
        { 
          id: '2', 
          title: 'Lumbar Spine MRI', 
          category: 'MRI', 
          description: 'Lower back pain assessment', 
          fileType: 'image', 
          fileName: 'demo_mri.jpg', 
          fileUrl: 'https://placehold.co/600x400/d9eaf3/1f5e7e?text=MRI+Sample',
          uploadedAt: new Date().toISOString()
        },
        { 
          id: '3', 
          title: 'Complete Blood Count', 
          category: 'Lab Report', 
          description: 'CBC results - normal ranges', 
          fileType: 'pdf', 
          fileName: 'cbc_report.pdf', 
          fileUrl: null,
          uploadedAt: new Date().toISOString()
        },
        { 
          id: '4', 
          title: 'Abdomen Ultrasound', 
          category: 'Ultrasound', 
          description: 'Gallbladder & liver', 
          fileType: 'image', 
          fileName: 'ultrasound.jpg', 
          fileUrl: 'https://placehold.co/600x400/cfe6f0/2c7da0?text=Ultrasound',
          uploadedAt: new Date().toISOString()
        }
      ];
      setMedicalFiles(demoData);
      localStorage.setItem('medical_gallery_files', JSON.stringify(demoData));
    }
  }, []);

  // Save to localStorage whenever medicalFiles changes
  useEffect(() => {
    if (medicalFiles.length > 0) {
      localStorage.setItem('medical_gallery_files', JSON.stringify(medicalFiles));
    }
  }, [medicalFiles]);

  const addFile = (newFile) => {
    setMedicalFiles([newFile, ...medicalFiles]);
  };

  const deleteFile = (id) => {
    setMedicalFiles(medicalFiles.filter(file => file.id !== id));
  };

  const updateFile = (updatedFile) => {
    setMedicalFiles(medicalFiles.map(file => 
      file.id === updatedFile.id ? updatedFile : file
    ));
  };

  return (
    <div className="app-container">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {activeTab === 'gallery' ? (
        <Gallery medicalFiles={medicalFiles} />
      ) : (
        <AdminPanel 
          medicalFiles={medicalFiles}
          onAddFile={addFile}
          onDeleteFile={deleteFile}
          onUpdateFile={updateFile}
        />
      )}
    </div>
  );
}

export default App;