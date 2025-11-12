import React from 'react';
import './BikeDetail.css';

interface BikeDetailProps {
  bikeName: string;
  bikeImage: string;
  onBack: () => void;
}

const BikeDetail: React.FC<BikeDetailProps> = ({ bikeName, bikeImage, onBack }) => {
  return (
    <div className="bike-detail">
      {/* Header */}
      <div className="detail-header">
        <button className="back-button" onClick={onBack}>
          <span className="back-icon">←</span>
        </button>
        <h1 className="detail-title">{bikeName}</h1>
      </div>

      {/* Bike Display */}
      <div className="bike-display">
        <div className="bike-showcase">
          <img 
            src={bikeImage} 
            alt={bikeName}
            className="bike-image"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'http://localhost:5001/images/placeholder.jpg';
            }}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="detail-actions">
        <button className="action-btn edit-btn">
          <span className="btn-icon">✏️</span>
          Edit Build
        </button>
        <button className="action-btn share-btn">
          <span className="btn-icon">📤</span>
          Share
        </button>
        <button className="action-btn export-btn">
          <span className="btn-icon">📸</span>
          Export
        </button>
      </div>
    </div>
  );
};

export default BikeDetail;