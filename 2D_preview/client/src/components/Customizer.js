import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import Scene from './Scene';
import './Customizer.css'; // We'll create this file for styling

const API_URL = 'http://localhost:5001/api';

function Customizer() {
  // State to hold all available parts fetched from the API
  const [allParts, setAllParts] = useState([]);
  
  // State to hold the currently selected parts for the build
  const [selectedParts, setSelectedParts] = useState({
    frame: null,
    wheels: null,
    saddle: null,
    // Add other part types here (e.g., handlebars)
  });

  // Fetch all parts from the backend when the component mounts
  useEffect(() => {
    const fetchParts = async () => {
      try {
        const response = await axios.get(`${API_URL}/parts`);
        setAllParts(response.data);

        // Set default parts for the initial view
        const defaults = {
          frame: response.data.find(p => p.type === 'frame'),
          wheels: response.data.find(p => p.type === 'wheels'),
          saddle: response.data.find(p => p.type === 'saddle'),
        };
        setSelectedParts(defaults);

      } catch (error) {
        console.error("Error fetching parts:", error);
      }
    };
    fetchParts();
  }, []);

  // Function to handle part selection from the UI
  const handlePartSelect = (part) => {
    setSelectedParts(prev => ({
      ...prev,
      [part.type]: part,
    }));
  };
  
  // Automatically calculate total price and weight whenever selectedParts changes
  const { totalPrice, totalWeight } = useMemo(() => {
    return Object.values(selectedParts).reduce(
      (acc, part) => {
        if (part) {
          acc.totalPrice += part.price;
          acc.totalWeight += part.weight;
        }
        return acc;
      },
      { totalPrice: 0, totalWeight: 0 }
    );
  }, [selectedParts]);
  
  // Function to save the build
  const handleSaveBuild = async () => {
    const buildName = prompt("Enter a name for your build:", "My Custom Bike");
    if (!buildName) return;

    const partIds = Object.values(selectedParts).filter(p => p).map(p => p._id);

    try {
      const response = await axios.post(`${API_URL}/builds`, {
        name: buildName,
        partIds: partIds,
      });
      alert(`Build "${response.data.name}" saved successfully!`);
    } catch (error) {
      console.error("Error saving build:", error);
      alert("Failed to save build.");
    }
  };

  // Helper to render selection buttons for a part type
  const renderPartOptions = (partType) => {
    return allParts
      .filter(part => part.type === partType)
      .map(part => (
        <button 
          key={part._id} 
          className={`part-button ${selectedParts[partType]?._id === part._id ? 'active' : ''}`}
          onClick={() => handlePartSelect(part)}
        >
          <img src={part.thumbnailUrl} alt={part.name} className="thumbnail" />
          {part.name}
        </button>
      ));
  };

  return (
    <div className="customizer-container">
      <div className="scene-wrapper">
        <Scene selectedParts={selectedParts} />
      </div>
      <div className="ui-panel">
        <h2>Customize Your Bike</h2>
        <div className="options-group">
          <h3>Frames</h3>
          {renderPartOptions('frame')}
        </div>
        <div className="options-group">
          <h3>Wheels</h3>
          {renderPartOptions('wheels')}
        </div>
        <div className="options-group">
          <h3>Saddles</h3>
          {renderPartOptions('saddle')}
        </div>
        
        <div className="build-summary">
          <h3>Build Summary</h3>
          <p>Total Price: <strong>₹{totalPrice.toLocaleString('en-IN')}</strong></p>
          <p>Total Weight: <strong>{totalWeight.toFixed(2)} kg</strong></p>
          <button className="save-button" onClick={handleSaveBuild}>
            Save Build
          </button>
        </div>
      </div>
    </div>
  );
}

export default Customizer;