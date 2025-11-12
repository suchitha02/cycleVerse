import React, { useState } from 'react';
import { Part } from '../../types';
import './PartCard.css';

interface PartCardProps {
  part: Part;
  onSelect: () => void;
  showDetails?: boolean;
}

const PartCard: React.FC<PartCardProps> = ({ 
  part, 
  onSelect, 
  showDetails = false 
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  const formatPrice = (price: number) => {
    return price > 0 ? `$${price.toFixed(2)}` : 'Price not available';
  };

  const formatWeight = (weight: number) => {
    return weight > 0 ? `${weight.toFixed(1)}kg` : 'Weight not specified';
  };

  return (
    <div className="part-card" onClick={onSelect}>
      <div className="part-image-container">
        {!imageLoaded && (
          <div className="image-placeholder">
            <div className="placeholder-icon">📦</div>
          </div>
        )}
        <img
          src={imageError ? '/images/placeholder.jpg' : part.imageUrl}
          alt={part.name}
          className={`part-image ${imageLoaded ? 'loaded' : ''}`}
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
        <div className="part-overlay">
          <button className="select-button">
            <span>Add to Bike</span>
            <span className="select-icon">+</span>
          </button>
        </div>
      </div>

      <div className="part-info">
        <h4 className="part-name">{part.name}</h4>
        
        <div className="part-meta">
          <span className="part-price">{formatPrice(part.price)}</span>
          <span className="part-weight">{formatWeight(part.weight)}</span>
        </div>

        {part.modelVariations.length > 1 && (
          <div className="model-variations">
            <span className="variations-label">
              {part.modelVariations.length} variations
            </span>
          </div>
        )}

        {showDetails && Object.keys(part.specifications).length > 0 && (
          <div className="part-specs">
            <h5>Specifications:</h5>
            <ul>
              {Object.entries(part.specifications).slice(0, 3).map(([key, value]) => (
                <li key={key}>
                  <strong>{key}:</strong> {value}
                </li>
              ))}
              {Object.keys(part.specifications).length > 3 && (
                <li className="more-specs">
                  +{Object.keys(part.specifications).length - 3} more...
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default PartCard;