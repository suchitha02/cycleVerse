import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="layout">
      <header className="layout-header">
        <div className="header-content">
          <div className="logo">
            <h1>Bike Builder</h1>
            <span className="tagline">Customize Your Perfect Ride</span>
          </div>
          
          <nav className="main-nav">
            <Link 
              to="/builder" 
              className={`nav-link ${isActive('/builder') ? 'active' : ''}`}
            >
              <span className="nav-icon">🔧</span>
              Builder
            </Link>
            <Link 
              to="/parts" 
              className={`nav-link ${isActive('/parts') ? 'active' : ''}`}
            >
              <span className="nav-icon">⚙️</span>
              Parts Library
            </Link>
            <Link 
              to="/gallery" 
              className={`nav-link ${isActive('/gallery') ? 'active' : ''}`}
            >
              <span className="nav-icon">🖼️</span>
              Gallery
            </Link>
            <Link 
              to="/arena" 
              className={`nav-link ${isActive('/arena') ? 'active' : ''}`}
            >
              <span className="nav-icon">🏆</span>
              Arena
            </Link>
          </nav>
        </div>
      </header>

      <main className="layout-main">
        {children}
      </main>

      <footer className="layout-footer">
        <div className="footer-content">
          <p>&copy; 2024 Bike Builder. Built with React & Node.js</p>
          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <a href="#help">Help</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;