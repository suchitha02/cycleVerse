import React, { useState } from 'react';

interface SelectedParts {
  frame: string;
  wheels: string;
  saddle: string;
  handlebar: string;
}

const BikeCustomizer: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [selectedParts, setSelectedParts] = useState<SelectedParts>({
    frame: 'mountain',
    wheels: 'standard',
    saddle: 'comfort',
    handlebar: 'straight'
  });

  const parts = {
    frame: [
      { id: 'mountain', name: 'Mountain', icon: '🏔️', color: '#e74c3c' },
      { id: 'road', name: 'Road', icon: '🏁', color: '#3498db' },
      { id: 'hybrid', name: 'Hybrid', icon: '🌟', color: '#2ecc71' },
      { id: 'electric', name: 'Electric', icon: '⚡', color: '#f39c12' }
    ],
    wheels: [
      { id: 'standard', name: 'Standard', icon: '⭕', color: '#95a5a6' },
      { id: 'sport', name: 'Sport', icon: '🎯', color: '#e67e22' },
      { id: 'offroad', name: 'Off-road', icon: '🌄', color: '#8b4513' },
      { id: 'racing', name: 'Racing', icon: '🏎️', color: '#ff1744' }
    ],
    saddle: [
      { id: 'comfort', name: 'Comfort', icon: '🛋️', color: '#9b59b6' },
      { id: 'sport', name: 'Sport', icon: '🏃', color: '#e74c3c' },
      { id: 'racing', name: 'Racing', icon: '🏁', color: '#3498db' },
      { id: 'touring', name: 'Touring', icon: '🗺️', color: '#2ecc71' }
    ],
    handlebar: [
      { id: 'straight', name: 'Straight', icon: '➖', color: '#34495e' },
      { id: 'drop', name: 'Drop', icon: '🌙', color: '#16a085' },
      { id: 'riser', name: 'Riser', icon: '📈', color: '#27ae60' },
      { id: 'bullhorn', name: 'Bullhorn', icon: '🐂', color: '#d35400' }
    ]
  };

  const selectPart = (category: keyof SelectedParts, partId: string) => {
    setSelectedParts(prev => ({
      ...prev,
      [category]: partId
    }));
  };

  const getPartColor = (category: keyof SelectedParts) => {
    const part = parts[category].find(p => p.id === selectedParts[category]);
    return part?.color || '#ffffff';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="w-[95%] h-[90%] bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-black bg-opacity-30 p-4 flex justify-between items-center border-b border-gray-700">
          <h2 className="text-xl font-bold text-blue-400">🚴‍♂️ 2D Bike Customizer</h2>
          <button 
            onClick={onClose}
            className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            ✕ Close
          </button>
        </div>

        <div className="flex h-full">
          {/* Sidebar */}
          <div className="w-80 bg-black bg-opacity-20 p-6 overflow-y-auto">
            {Object.entries(parts).map(([category, categoryParts]) => (
              <div key={category} className="mb-8">
                <h3 className="text-blue-400 text-lg font-semibold mb-4 uppercase tracking-wide">
                  {category === 'frame' && '🚲 Frames'}
                  {category === 'wheels' && '🛞 Wheels'}
                  {category === 'saddle' && '🪑 Saddles'}
                  {category === 'handlebar' && '🚴 Handlebars'}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {categoryParts.map((part) => (
                    <div
                      key={part.id}
                      onClick={() => selectPart(category as keyof SelectedParts, part.id)}
                      className={`
                        bg-gray-800 bg-opacity-50 border rounded-lg p-4 cursor-pointer transition-all duration-300 text-center
                        ${selectedParts[category as keyof SelectedParts] === part.id 
                          ? 'border-blue-400 bg-blue-400 bg-opacity-20 transform scale-105' 
                          : 'border-gray-600 hover:border-blue-400 hover:bg-blue-400 hover:bg-opacity-10 hover:transform hover:scale-105'
                        }
                      `}
                    >
                      <div className="text-3xl mb-2">{part.icon}</div>
                      <div className="text-white text-sm font-medium">{part.name}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Main Canvas */}
          <div className="flex-1 flex flex-col">
            <div className="p-6 border-b border-gray-700">
              <h1 className="text-2xl font-bold text-white">Bike Preview</h1>
              <p className="text-gray-400">Click on parts to customize your bike</p>
            </div>
            
            <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
              <div className="relative w-[600px] h-[400px] bg-gray-800 bg-opacity-30 border-2 border-gray-600 rounded-xl overflow-hidden">
                {/* Bike Frame */}
                <svg 
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500"
                  width="400" 
                  height="200" 
                  viewBox="0 0 400 200"
                >
                  {/* Frame */}
                  <path 
                    d="M80 120 L120 80 L280 80 L320 120" 
                    stroke={getPartColor('frame')} 
                    strokeWidth="4" 
                    fill="none" 
                    opacity="0.9"
                    className="transition-all duration-500"
                  />
                  <path 
                    d="M120 80 L180 40" 
                    stroke={getPartColor('frame')} 
                    strokeWidth="4" 
                    fill="none" 
                    opacity="0.9"
                    className="transition-all duration-500"
                  />
                  <path 
                    d="M170 40 L190 40" 
                    stroke={getPartColor('handlebar')} 
                    strokeWidth="6" 
                    fill="none" 
                    opacity="0.9"
                    className="transition-all duration-500"
                  />
                  <path 
                    d="M120 80 L120 110" 
                    stroke={getPartColor('frame')} 
                    strokeWidth="4" 
                    fill="none" 
                    opacity="0.9"
                  />
                  
                  {/* Saddle */}
                  <ellipse 
                    cx="260" 
                    cy="70" 
                    rx="25" 
                    ry="8" 
                    fill={getPartColor('saddle')} 
                    opacity="0.9"
                    className="transition-all duration-500"
                  />
                  
                  {/* Wheels */}
                  <circle 
                    cx="80" 
                    cy="120" 
                    r="35" 
                    stroke={getPartColor('wheels')} 
                    strokeWidth="4" 
                    fill="none" 
                    opacity="0.9"
                    className="transition-all duration-500"
                  />
                  <circle 
                    cx="320" 
                    cy="120" 
                    r="35" 
                    stroke={getPartColor('wheels')} 
                    strokeWidth="4" 
                    fill="none" 
                    opacity="0.9"
                    className="transition-all duration-500"
                  />
                  
                  {/* Wheel spokes */}
                  <g stroke={getPartColor('wheels')} strokeWidth="1" opacity="0.6" className="transition-all duration-500">
                    <line x1="80" y1="85" x2="80" y2="155" />
                    <line x1="45" y1="120" x2="115" y2="120" />
                    <line x1="320" y1="85" x2="320" y2="155" />
                    <line x1="285" y1="120" x2="355" y2="120" />
                  </g>
                </svg>

                {/* Selection Indicators */}
                <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 rounded-lg p-3">
                  <div className="text-white text-sm">
                    <div><strong>Frame:</strong> {parts.frame.find(p => p.id === selectedParts.frame)?.name}</div>
                    <div><strong>Wheels:</strong> {parts.wheels.find(p => p.id === selectedParts.wheels)?.name}</div>
                    <div><strong>Saddle:</strong> {parts.saddle.find(p => p.id === selectedParts.saddle)?.name}</div>
                    <div><strong>Handlebar:</strong> {parts.handlebar.find(p => p.id === selectedParts.handlebar)?.name}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BikeCustomizer;