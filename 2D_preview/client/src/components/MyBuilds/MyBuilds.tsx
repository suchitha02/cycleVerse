import React, { useState, useEffect } from 'react';
import './MyBuilds.css';

interface SavedBuild {
  id: string;
  name: string;
  price: number;
  image: string;
  parts: number;
  timestamp: string;
}

const MyBuilds: React.FC = () => {
  const [builds, setBuilds] = useState<SavedBuild[]>([]);

  useEffect(() => {
    // Load saved builds from localStorage
    const savedBuilds = localStorage.getItem('saved-builds');
    if (savedBuilds) {
      setBuilds(JSON.parse(savedBuilds));
    } else {
      // Demo data for now
      setBuilds([
        {
          id: '1',
          name: 'PEUGEOT - LR01',
          price: 1999.99,
          image: '/images/placeholder.jpg',
          parts: 8,
          timestamp: new Date().toISOString()
        },
        {
          id: '2', 
          name: 'PILOT - CHROMOLY 520',
          price: 3999.99,
          image: '/images/placeholder.jpg',
          parts: 12,
          timestamp: new Date().toISOString()
        }
      ]);
    }
  }, []);

  const handleBuildClick = (build: SavedBuild) => {
    // Navigate to build detail view
    console.log('Opening build:', build.name);
  };

  const updateQuantity = (buildId: string, change: number) => {
    // For now, just log the action
    console.log(`Update quantity for build ${buildId} by ${change}`);
  };

  return (
    <div className="my-builds">
      {/* Header */}
      <div className="builds-header">
        <button className="back-button">
          <span className="back-icon">←</span>
        </button>
        <h1 className="builds-title">My Builds</h1>
      </div>

      {/* Builds List */}
      <div className="builds-content">
        <div className="builds-list">
          {builds.map((build) => (
            <div key={build.id} className="build-item">
              <div className="build-image">
                <img 
                  src={build.image} 
                  alt={build.name}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'http://localhost:5001/images/placeholder.jpg';
                  }}
                />
              </div>
              
              <div className="build-info">
                <h3 className="build-name">{build.name}</h3>
                <p className="build-price">${build.price.toLocaleString()}</p>
              </div>
              
              <div className="build-controls">
                <button 
                  className="quantity-btn"
                  onClick={() => updateQuantity(build.id, 1)}
                >
                  <span className="plus-icon">+</span>
                </button>
                <span className="quantity">1</span>
                <button 
                  className="quantity-btn"
                  onClick={() => updateQuantity(build.id, -1)}
                >
                  <span className="minus-icon">−</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyBuilds;