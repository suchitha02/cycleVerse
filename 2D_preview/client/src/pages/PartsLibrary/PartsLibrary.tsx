import React from 'react';
import './PartsLibrary.css';

const PartsLibrary: React.FC = () => {
  return (
    <div className="parts-library">
      <div className="page-header">
        <h1>Parts Library</h1>
        <p>Browse and manage all available bike parts</p>
      </div>
      
      <div className="page-content">
        <div className="coming-soon">
          <div className="coming-soon-icon">⚙️</div>
          <h2>Parts Library Coming Soon</h2>
          <p>
            This page will allow you to browse, search, and manage all available bike parts.
            Features will include detailed part specifications, filtering, and part management.
          </p>
          <div className="features-list">
            <div className="feature">
              <span className="feature-icon">•</span>
              <span>Advanced Search & Filtering</span>
            </div>
            <div className="feature">
              <span className="feature-icon">•</span>
              <span>Detailed Part Specifications</span>
            </div>
            <div className="feature">
              <span className="feature-icon">•</span>
              <span>Category Management</span>
            </div>
            <div className="feature">
              <span className="feature-icon">⭐</span>
              <span>Part Ratings & Reviews</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartsLibrary;