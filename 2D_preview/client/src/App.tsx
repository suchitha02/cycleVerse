import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import SimpleBikeBuilder from './components/SimpleBikeBuilder/SimpleBikeBuilder';
import { CycleNexusArena } from './pages';
import './App.css';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Routes without Layout (no header/footer) */}
        <Route path="/" element={<Navigate to="/builder" replace />} />
        <Route path="/builder" element={<SimpleBikeBuilder />} />
        <Route path="/arena" element={<CycleNexusArena />} />
        
        {/* Other routes with Layout */}
        <Route path="/*" element={
          <Layout>
            <Routes>
              <Route path="/parts" element={<div>Parts Library - Coming Soon</div>} />
              <Route path="/gallery" element={<div>Gallery - Coming Soon</div>} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </Router>
  );
};

export default App;