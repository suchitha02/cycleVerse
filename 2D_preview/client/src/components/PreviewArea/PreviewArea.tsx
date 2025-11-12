import React, { useState, useRef, useEffect } from 'react';
import { Assembly, Part, PreviewAreaProps } from '../../types';
import BikeCanvas from '../BikeCanvas';
import './PreviewArea.css';

interface ExtendedPreviewAreaProps extends PreviewAreaProps {
  onResetAssembly?: () => void;
  onSaveAssembly?: () => void;
  onExportImage?: () => void;
  parts?: Part[];
}

const PreviewArea: React.FC<ExtendedPreviewAreaProps> = ({
  assembly,
  onPartRemove,
  onPartReplace,
  onPartMove,
  onResetAssembly,
  onSaveAssembly,
  onExportImage,
  parts = []
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canvasSize, setCanvasSize] = useState({ width: 800, height: 600 });
  const [selectedPartId, setSelectedPartId] = useState<string | null>(null);

  // Update canvas size based on container dimensions
  useEffect(() => {
    const updateCanvasSize = () => {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        setCanvasSize({
          width: Math.max(width - 40, 400), // Account for padding
          height: Math.max(height - 40, 300)
        });
      }
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);
    return () => window.removeEventListener('resize', updateCanvasSize);
  }, []);

  const handlePartClick = (partId: string) => {
    setSelectedPartId(partId);
  };

  const handlePartDrop = (part: Part, position: { x: number; y: number }) => {
    if (onPartMove) {
      onPartMove(part._id, position);
    }
  };

  const handleRemoveSelectedPart = () => {
    if (selectedPartId && onPartRemove) {
      onPartRemove(selectedPartId);
      setSelectedPartId(null);
    }
  };

  const handleClearSelection = () => {
    setSelectedPartId(null);
  };

  const selectedPart = assembly.parts.find(p => p.partId === selectedPartId);

  return (
    <div className="preview-area" ref={containerRef}>
      <div className="preview-header">
        <h3>Bike Assembly Preview</h3>
        <div className="preview-controls">
          <div className="assembly-stats">
            <span className="stat-item">
              <strong>{assembly.parts.length}</strong> parts
            </span>
            <span className="stat-item">
              <strong>${assembly.totalPrice.toFixed(2)}</strong>
            </span>
            <span className="stat-item">
              <strong>{assembly.totalWeight.toFixed(1)}kg</strong>
            </span>
          </div>
          
          {selectedPartId && (
            <div className="selection-controls">
              <span className="selected-info">Part selected</span>
              <button 
                className="remove-button"
                onClick={handleRemoveSelectedPart}
                title="Remove selected part"
              >
                Remove
              </button>
              <button 
                className="clear-button"
                onClick={handleClearSelection}
                title="Clear selection"
              >
                ✕
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="canvas-container">
        {assembly.parts.length === 0 ? (
          <div className="empty-assembly">
            <div className="empty-icon">🚲</div>
            <h4>Start Building Your Bike</h4>
            <p>Select parts from the catalog to see them appear here</p>
          </div>
        ) : (
          <BikeCanvas
            assembly={assembly}
            parts={parts}
            onPartClick={handlePartClick}
            onPartDrop={handlePartDrop}
            canvasSize={canvasSize}
            selectedPartId={selectedPartId}
            onExportCanvas={(canvas) => {
              // Export canvas as image
              const link = document.createElement('a');
              link.download = `bike-assembly-${new Date().getTime()}.png`;
              link.href = canvas.toDataURL('image/png');
              link.click();
            }}
          />
        )}
      </div>

      <div className="preview-footer">
        <div className="assembly-actions">
          <button 
            className="reset-button"
            onClick={() => {
              if (onResetAssembly) {
                onResetAssembly();
              }
              setSelectedPartId(null);
            }}
            disabled={assembly.parts.length === 0}
          >
            Clear All
          </button>
          
          <button 
            className="save-button"
            onClick={() => {
              if (onSaveAssembly) {
                onSaveAssembly();
              }
            }}
            disabled={assembly.parts.length === 0}
          >
            Save Assembly
          </button>
          
          <button 
            className="export-button"
            onClick={() => {
              if (onExportImage) {
                onExportImage();
              }
            }}
            disabled={assembly.parts.length === 0}
          >
            Export Image
          </button>
        </div>
      </div>
    </div>
  );
};

export default PreviewArea;