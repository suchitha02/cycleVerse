import React from 'react';
import './AssemblyGallery.css';

const AssemblyGallery: React.FC = () => {
  return (
    <div className="assembly-gallery">
      <div className="page-header">
        <h1>Assembly Gallery</h1>
        <p>View and manage your saved bike assemblies</p>
      </div>
      
      <div className="page-content">
        <div className="coming-soon">
          <div className="coming-soon-icon">🖼️</div>
          <h2>Assembly Gallery Coming Soon</h2>
          <p>
            This page will showcase all your saved bike assemblies with beautiful previews.
            You'll be able to view, edit, share, and manage your custom bike builds.
          </p>
          <div className="features-list">
            <div className="feature">
              <span className="feature-icon">•</span>
              <span>Beautiful Assembly Previews</span>
            </div>
            <div className="feature">
              <span className="feature-icon">•</span>
              <span>Save & Organize Builds</span>
            </div>
            <div className="feature">
              <span className="feature-icon">•</span>
              <span>Share Your Creations</span>
            </div>
            <div className="feature">
              <span className="feature-icon">•</span>
              <span>Build Statistics</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssemblyGallery;