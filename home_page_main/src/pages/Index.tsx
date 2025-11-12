import { useState } from 'react';
import BikeCustomizer from '../components/BikeCustomizer';

const Index = () => {
  const [showCustomizer, setShowCustomizer] = useState(false);

  return (
    <div>
      <header className="navbar">
        <h1 className="logo">CycleVerse</h1>
        <nav>
          <ul>
            <li>Home</li>
            <li>E-Bikes</li>
            <li onClick={() => window.open("http://localhost:8085/about", "_blank")} style={{cursor: 'pointer'}}>About</li>
            <li>Contact</li>
          </ul>
        </nav>
        <button className="test-btn">Test Ride</button>
      </header>

      <section className="hero">
        <h3 className="tagline">Power, Precision, Presence</h3>
        <h1 className="super-text">Super Rider</h1>
        <p className="description">
          Lightweight, Agile, Built for the Urban Explorer. Power, Precision, Presence. 
          Discover the new era of performance cycling.
        </p>
        <div className="buttons">
          <button className="shop-btn">Shop Now</button>
          <button className="build-btn">Build Your Ride</button>
          <button 
            className="feature-btn"
            onClick={() => setShowCustomizer(true)}
            style={{
              background: 'linear-gradient(135deg, #3498db, #2980b9)',
              border: 'none',
              padding: '12px 24px',
              color: 'white',
              fontWeight: '600',
              borderRadius: '6px',
              cursor: 'pointer',
              marginLeft: '20px',
              transition: 'all 0.3s ease'
            }}
          >
            🎨 2D Customizer
          </button>
          <button 
            className="feature-btn"
            onClick={() => window.open('/static.html', '_blank')}
            style={{
              background: 'linear-gradient(135deg, #2ecc71, #27ae60)',
              border: 'none',
              padding: '12px 24px',
              color: 'white',
              fontWeight: '600',
              borderRadius: '6px',
              cursor: 'pointer',
              marginLeft: '10px',
              transition: 'all 0.3s ease'
            }}
          >
            🚀 All Features
          </button>
        </div>
        <img src="/image(1).jpg" alt="bike" className="bike-img" />
      </section>

      {showCustomizer && (
        <BikeCustomizer onClose={() => setShowCustomizer(false)} />
      )}
    </div>
  );
};

export default Index;
