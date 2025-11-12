import React, { useState } from 'react';
import axios from 'axios';
import './Customizer2D.css'; // We will create this

function Customizer2D() {
  const [frame, setFrame] = useState('Road Bike Frame');
  const [handles, setHandles] = useState('Drop Handlebars');
  const [saddle, setSaddle] = useState('Racing Saddle');
  const [pedals, setPedals] = useState('Clip-in Pedals');
  const [color, setColor] = useState('#ff0000'); // Default to red
  const [description, setDescription] = useState('flame stickers on the frame');

  const [imageUrl, setImageUrl] = useState(''); // To hold the AI-generated image
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    setImageUrl('');

    // The data we will send to the backend
    const bikeData = {
      frame,
      handles,
      saddle,
      pedals,
      color,
      description
    };

    try {
      // Send the data to our new API endpoint
      const response = await axios.post('http://localhost:5001/api/generate-image', bikeData);
      
      // Set the image URL from the server's response
      setImageUrl(response.data.imageUrl);

    } catch (err) {
      setError('Failed to generate image. Please try again.');
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div className="customizer-container-2d">
      <div className="options-panel">
        <h2>Build Your Custom 2D Bike</h2>
        
        <label>Frame Style</label>
        <select value={frame} onChange={(e) => setFrame(e.target.value)}>
          <option>Road Bike Frame</option>
          <option>Mountain Bike Frame</option>
          <option>Hybrid Frame</option>
          <option>Cruiser Frame</option>
        </select>
        
        <label>Handlebar Style</label>
        <select value={handles} onChange={(e) => setHandles(e.target.value)}>
          <option>Drop Handlebars</option>
          <option>Flat Handlebars</option>
          <option>Riser Handlebars</option>
          <option>Bullhorn Handlebars</option>
        </select>

        <label>Saddle Type</label>
        <select value={saddle} onChange={(e) => setSaddle(e.target.value)}>
          <option>Racing Saddle</option>
          <option>Comfort Saddle</option>
          <option>Gel Saddle</option>
        </select>

        <label>Pedal Type</label>
        <select value={pedals} onChange={(e) => setPedals(e.target.value)}>
          <option>Clip-in Pedals</option>
          <option>Flat Pedals</option>
          <option>Toe Cages</option>
        </select>

        <label>Main Color</label>
        <input 
          type="color" 
          value={color} 
          onChange={(e) => setColor(e.target.value)} 
          className="color-picker"
        />

        <label>Custom Details (Stickers, etc.)</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g., 'blue flame stickers', 'a white stripe on the frame'"
        />

        <button onClick={handleGenerate} disabled={loading}>
          {loading ? 'Generating...' : 'Generate My Bike'}
        </button>
      </div>

      <div className="image-panel">
        {loading && <div className="loader">Creating your bike...</div>}
        {error && <div className="error-message">{error}</div>}
        
        {!loading && !imageUrl && (
          <div className="placeholder-text">
            Your custom bike image will appear here.
          </div>
        )}
        
        {imageUrl && (
          <img src={imageUrl} alt="Custom generated bicycle" />
        )}
      </div>
    </div>
  );
}

export default Customizer2D;