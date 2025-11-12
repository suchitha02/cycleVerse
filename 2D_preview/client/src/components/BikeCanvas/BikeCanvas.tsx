import React, { useRef, useEffect, useState } from 'react';
import { BikeCanvasProps, PartCategory, PartPositionConfig, CanvasPosition } from '../../types';
import { imageAnalyzer, PartAnalysis } from '../../utils/imageAnalysis';
import { PartPositioningEngine, PositionedPart } from '../../utils/partPositioning';
import './BikeCanvas.css';

// Part positioning configuration
const PART_POSITIONS: Record<string, PartPositionConfig> = {
  frame: {
    category: PartCategory.FRAME,
    basePosition: { x: 400, y: 300 },
    zIndex: 1,
    anchorPoints: [
      { x: 350, y: 200 }, // Handlebar mount
      { x: 200, y: 450 }, // Front wheel
      { x: 600, y: 450 }, // Rear wheel
      { x: 450, y: 250 }  // Saddle mount
    ]
  },
  wheels: {
    category: PartCategory.WHEELS,
    basePosition: { x: 200, y: 450 },
    zIndex: 2,
    anchorPoints: []
  },
  tyres: {
    category: PartCategory.TYRES,
    basePosition: { x: 200, y: 450 },
    zIndex: 3,
    anchorPoints: []
  },
  handlebars: {
    category: PartCategory.HANDLEBARS,
    basePosition: { x: 350, y: 200 },
    zIndex: 4,
    anchorPoints: []
  },
  saddle: {
    category: PartCategory.SADDLE,
    basePosition: { x: 450, y: 250 },
    zIndex: 4,
    anchorPoints: []
  },
  brakes: {
    category: PartCategory.BRAKES,
    basePosition: { x: 300, y: 350 },
    zIndex: 5,
    anchorPoints: []
  },
  accessories: {
    category: PartCategory.ACCESSORIES,
    basePosition: { x: 400, y: 200 },
    zIndex: 6,
    anchorPoints: []
  }
};

interface BikeCanvasExtendedProps extends BikeCanvasProps {
  selectedPartId?: string | null;
  onExportCanvas?: (canvas: HTMLCanvasElement) => void;
}

const BikeCanvas: React.FC<BikeCanvasExtendedProps> = ({
  assembly,
  parts,
  onPartClick,
  onPartDrop,
  canvasSize,
  selectedPartId,
  onExportCanvas
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredPartId, setHoveredPartId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState<CanvasPosition>({ x: 0, y: 0 });
  const [showGrid, setShowGrid] = useState(true);
  const [loadedImages, setLoadedImages] = useState<Map<string, HTMLImageElement>>(new Map());
  const [loadingImages, setLoadingImages] = useState<Set<string>>(new Set());
  const [partAnalyses, setPartAnalyses] = useState<Map<string, PartAnalysis>>(new Map());
  const [positioningEngine] = useState(new PartPositioningEngine());
  const [positionedParts, setPositionedParts] = useState<PositionedPart[]>([]);

  // Load part images when assembly changes
  useEffect(() => {
    const loadImages = async () => {
      const newLoadingSet = new Set<string>();
      
      const imagePromises = assembly.parts.map(async (assemblyPart) => {
        // Find the actual part data to get the image URL
        const partData = parts.find(p => p._id === assemblyPart.partId);
        if (partData && !loadedImages.has(assemblyPart.partId)) {
          newLoadingSet.add(assemblyPart.partId);
          setLoadingImages(prev => new Set(prev.add(assemblyPart.partId)));
          
          const img = new Image();
          img.crossOrigin = 'anonymous';
          
          return new Promise<void>((resolve) => {
            img.onload = async () => {
              setLoadedImages(prev => new Map(prev.set(assemblyPart.partId, img)));
              
              // Analyze the image for attachment points
              try {
                const analysis = await imageAnalyzer.analyzePartImage(partData.imageUrl, partData.category);
                setPartAnalyses(prev => new Map(prev.set(assemblyPart.partId, analysis)));
                positioningEngine.setPartAnalysis(assemblyPart.partId, analysis);
              } catch (error) {
                console.warn('Failed to analyze image:', partData.imageUrl, error);
              }
              
              setLoadingImages(prev => {
                const newSet = new Set(prev);
                newSet.delete(assemblyPart.partId);
                return newSet;
              });
              resolve();
            };
            img.onerror = () => {
              // Use placeholder image on error
              const placeholderImg = new Image();
              placeholderImg.onload = () => {
                setLoadedImages(prev => new Map(prev.set(assemblyPart.partId, placeholderImg)));
                setLoadingImages(prev => {
                  const newSet = new Set(prev);
                  newSet.delete(assemblyPart.partId);
                  return newSet;
                });
                resolve();
              };
              placeholderImg.onerror = () => {
                // If even placeholder fails, resolve anyway to avoid hanging
                setLoadingImages(prev => {
                  const newSet = new Set(prev);
                  newSet.delete(assemblyPart.partId);
                  return newSet;
                });
                resolve();
              };
              placeholderImg.src = '/images/placeholder.jpg';
            };
            img.src = partData.imageUrl;
          });
        }
        return Promise.resolve();
      });

      await Promise.all(imagePromises);
    };

    if (assembly.parts.length > 0) {
      loadImages();
    }
  }, [assembly.parts, parts, loadedImages]);

  // Calculate optimal positions when parts or analyses change
  useEffect(() => {
    if (assembly.parts.length > 0 && partAnalyses.size > 0) {
      const positioned = positioningEngine.calculateOptimalPositions(assembly, parts, canvasSize);
      setPositionedParts(positioned);
    }
  }, [assembly, parts, partAnalyses, canvasSize, positioningEngine]);

  // Draw the bike assembly on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvasSize.width, canvasSize.height);

    // Draw background grid (optional)
    if (showGrid) {
      drawGrid(ctx, canvasSize);
    }

    // Draw assembly parts with intelligent positioning
    positionedParts
      .sort((a, b) => a.zIndex - b.zIndex) // Draw in correct z-order
      .forEach((positionedPart) => {
        drawPositionedPart(ctx, positionedPart, selectedPartId, hoveredPartId);
      });

  }, [assembly, canvasSize, selectedPartId, hoveredPartId, loadedImages, positionedParts]);

  const drawPositionedPart = (
    ctx: CanvasRenderingContext2D,
    positionedPart: PositionedPart,
    selectedId: string | null | undefined,
    hoveredId: string | null
  ) => {
    const { part, position, scale, rotation } = positionedPart;
    const isSelected = selectedId === part._id;
    const isHovered = hoveredId === part._id;
    
    const image = loadedImages.get(part._id);
    
    if (image) {
      const size = {
        width: 120 * scale,
        height: 90 * scale
      };
      
      ctx.save();
      
      // Apply transformations
      ctx.translate(position.x, position.y);
      if (rotation !== 0) {
        ctx.rotate(rotation * Math.PI / 180);
      }
      
      // Add selection/hover effects
      if (isSelected) {
        ctx.shadowColor = '#667eea';
        ctx.shadowBlur = 15;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
      } else if (isHovered) {
        ctx.shadowColor = '#a0aec0';
        ctx.shadowBlur = 8;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
      }
      
      // Draw the image centered at position
      ctx.drawImage(
        image,
        -size.width / 2,
        -size.height / 2,
        size.width,
        size.height
      );
      
      ctx.restore();
      
      // Draw selection border if selected
      if (isSelected) {
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 3;
        ctx.strokeRect(
          position.x - size.width / 2 - 2,
          position.y - size.height / 2 - 2,
          size.width + 4,
          size.height + 4
        );
      }
      
      // Draw part name below the image
      ctx.fillStyle = '#2d3748';
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(
        part.name,
        position.x,
        position.y + size.height / 2 + 15
      );
    } else {
      // Fallback to placeholder if image not loaded
      const assemblyPart = assembly.parts.find(ap => ap.partId === part._id);
      if (assemblyPart) {
        const isLoading = loadingImages.has(part._id);
        drawPlaceholderPart(ctx, assemblyPart, selectedId, hoveredId, isLoading);
      }
    }
  };

  const drawGrid = (ctx: CanvasRenderingContext2D, size: { width: number; height: number }) => {
    ctx.strokeStyle = '#f0f0f0';
    ctx.lineWidth = 1;
    
    const gridSize = 20;
    
    // Vertical lines
    for (let x = 0; x <= size.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size.height);
      ctx.stroke();
    }
    
    // Horizontal lines
    for (let y = 0; y <= size.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size.width, y);
      ctx.stroke();
    }
  };



  const drawAssemblyPartImage = (
    ctx: CanvasRenderingContext2D, 
    assemblyPart: any, 
    selectedId: string | null | undefined, 
    hoveredId: string | null
  ) => {
    const position = assemblyPart.position || getDefaultPosition(assemblyPart.partId);
    const isSelected = selectedId === assemblyPart.partId;
    const isHovered = hoveredId === assemblyPart.partId;
    
    // Get the loaded image for this part
    const image = loadedImages.get(assemblyPart.partId);
    const partData = parts.find(p => p._id === assemblyPart.partId);
    
    if (image && partData) {
      const size = getPartImageSize(partData);
      
      // Draw the actual part image
      ctx.save();
      
      // Add selection/hover effects
      if (isSelected) {
        ctx.shadowColor = '#667eea';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
      } else if (isHovered) {
        ctx.shadowColor = '#a0aec0';
        ctx.shadowBlur = 5;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
      }
      
      // Draw the image
      ctx.drawImage(
        image,
        position.x - size.width / 2,
        position.y - size.height / 2,
        size.width,
        size.height
      );
      
      ctx.restore();
      
      // Draw selection border if selected
      if (isSelected) {
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 3;
        ctx.strokeRect(
          position.x - size.width / 2 - 2,
          position.y - size.height / 2 - 2,
          size.width + 4,
          size.height + 4
        );
      }
      
      // Draw part name below the image
      ctx.fillStyle = '#2d3748';
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(
        partData.name,
        position.x,
        position.y + size.height / 2 + 15
      );
    } else {
      // Show loading or placeholder if image not loaded
      const isLoading = loadingImages.has(assemblyPart.partId);
      drawPlaceholderPart(ctx, assemblyPart, selectedId, hoveredId, isLoading);
    }
  };

  const drawPlaceholderPart = (
    ctx: CanvasRenderingContext2D, 
    assemblyPart: any, 
    selectedId: string | null | undefined, 
    hoveredId: string | null,
    isLoading: boolean = false
  ) => {
    const position = assemblyPart.position || getDefaultPosition(assemblyPart.partId);
    const isSelected = selectedId === assemblyPart.partId;
    const isHovered = hoveredId === assemblyPart.partId;
    const size = { width: 80, height: 60 };
    
    // Draw placeholder rectangle
    ctx.fillStyle = isSelected ? '#667eea' : isHovered ? '#a0aec0' : '#e2e8f0';
    ctx.strokeStyle = isSelected ? '#5a67d8' : '#cbd5e0';
    ctx.lineWidth = isSelected ? 3 : 1;
    
    ctx.fillRect(
      position.x - size.width / 2,
      position.y - size.height / 2,
      size.width,
      size.height
    );
    
    ctx.strokeRect(
      position.x - size.width / 2,
      position.y - size.height / 2,
      size.width,
      size.height
    );
    
    // Draw loading or error text
    ctx.fillStyle = '#4a5568';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(
      isLoading ? 'Loading...' : 'Image Error',
      position.x,
      position.y
    );
  };

  const getDefaultPosition = (partId: string): CanvasPosition => {
    const partData = parts.find(p => p._id === partId);
    const centerX = canvasSize.width / 2;
    const centerY = canvasSize.height / 2;
    
    if (!partData) {
      return { x: centerX, y: centerY };
    }
    
    // Position parts based on their category in realistic bike positions
    const categoryPositions: Record<string, CanvasPosition> = {
      [PartCategory.FRAME]: { x: centerX, y: centerY },
      [PartCategory.WHEELS]: { x: centerX - 80, y: centerY + 60 }, // Front wheel
      [PartCategory.TYRES]: { x: centerX + 80, y: centerY + 60 }, // Rear wheel  
      [PartCategory.HANDLEBARS]: { x: centerX - 60, y: centerY - 60 },
      [PartCategory.SADDLE]: { x: centerX + 40, y: centerY - 40 },
      [PartCategory.BRAKES]: { x: centerX - 40, y: centerY + 20 },
      [PartCategory.ACCESSORIES]: { x: centerX, y: centerY - 80 },
    };
    
    // If multiple parts of same category, offset them slightly
    const sameCategory = assembly.parts.filter(p => {
      const otherPart = parts.find(part => part._id === p.partId);
      return otherPart?.category === partData.category;
    });
    
    const partIndex = sameCategory.findIndex(p => p.partId === partId);
    const basePosition = categoryPositions[partData.category] || { x: centerX, y: centerY };
    
    // Offset multiple parts of same category
    const offset = partIndex * 30;
    
    return {
      x: basePosition.x + (partIndex > 0 ? offset : 0),
      y: basePosition.y + (partIndex > 0 ? offset * 0.5 : 0)
    };
  };

  const getPartColor = (partId: string): string => {
    // Return different colors for different part types
    const colors = ['#48bb78', '#ed8936', '#9f7aea', '#38b2ac', '#f56565', '#4299e1'];
    const hash = partId.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
    return colors[hash % colors.length];
  };

  const getPartImageSize = (partData: any): { width: number; height: number } => {
    // Return appropriate sizes based on part category
    const categorySize: Record<string, { width: number; height: number }> = {
      [PartCategory.FRAME]: { width: 120, height: 80 },
      [PartCategory.WHEELS]: { width: 80, height: 80 },
      [PartCategory.TYRES]: { width: 85, height: 85 },
      [PartCategory.HANDLEBARS]: { width: 100, height: 40 },
      [PartCategory.SADDLE]: { width: 60, height: 30 },
      [PartCategory.BRAKES]: { width: 50, height: 50 },
      [PartCategory.ACCESSORIES]: { width: 60, height: 60 },
    };
    
    return categorySize[partData.category] || { width: 80, height: 60 };
  };

  const getPartSize = (partId: string): { width: number; height: number } => {
    const partData = parts.find(p => p._id === partId);
    return partData ? getPartImageSize(partData) : { width: 80, height: 60 };
  };

  const getPartLabel = (partId: string): string => {
    const partData = parts.find(p => p._id === partId);
    return partData ? partData.name : 'Unknown Part';
  };

  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Find clicked part
    const clickedPart = findPartAtPosition({ x, y });
    
    if (clickedPart && onPartClick) {
      onPartClick(clickedPart.partId);
    }
  };

  const handleCanvasMouseMove = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (isDragging && selectedPartId) {
      // Handle dragging
      const newPosition = {
        x: x - dragOffset.x,
        y: y - dragOffset.y
      };
      
      if (onPartDrop) {
        // Find the part being dragged
        const draggedPart = assembly.parts.find(p => p.partId === selectedPartId);
        if (draggedPart) {
          // Create a temporary part object for the drop handler
          const tempPart = { _id: selectedPartId } as any;
          onPartDrop(tempPart, newPosition);
        }
      }
    } else {
      // Find hovered part
      const hoveredPart = findPartAtPosition({ x, y });
      setHoveredPartId(hoveredPart ? hoveredPart.partId : null);

      // Update cursor
      canvas.style.cursor = hoveredPart ? 'pointer' : 'default';
    }
  };

  const handleCanvasMouseDown = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const clickedPart = findPartAtPosition({ x, y });
    
    if (clickedPart) {
      const partPos = clickedPart.position || getDefaultPosition(clickedPart.partId);
      setDragOffset({
        x: x - partPos.x,
        y: y - partPos.y
      });
      setIsDragging(true);
      
      if (onPartClick) {
        onPartClick(clickedPart.partId);
      }
    }
  };

  const handleCanvasMouseUp = () => {
    setIsDragging(false);
    setDragOffset({ x: 0, y: 0 });
  };

  const findPartAtPosition = (position: CanvasPosition) => {
    // Find which positioned part (if any) is at the given position
    const clickedPositioned = positionedParts.find(positionedPart => {
      const size = {
        width: 120 * positionedPart.scale,
        height: 90 * positionedPart.scale
      };
      
      return (
        position.x >= positionedPart.position.x - size.width / 2 &&
        position.x <= positionedPart.position.x + size.width / 2 &&
        position.y >= positionedPart.position.y - size.height / 2 &&
        position.y <= positionedPart.position.y + size.height / 2
      );
    });

    if (clickedPositioned) {
      // Return in the format expected by the rest of the code
      return assembly.parts.find(ap => ap.partId === clickedPositioned.part._id);
    }
    
    return null;
  };

  return (
    <div className="bike-canvas-container">
      <div className="canvas-controls">
        <button
          className={`grid-toggle ${showGrid ? 'active' : ''}`}
          onClick={() => setShowGrid(!showGrid)}
          title="Toggle grid"
        >
          Grid
        </button>
        
        <button
          className="export-canvas-button"
          onClick={() => {
            if (onExportCanvas && canvasRef.current) {
              onExportCanvas(canvasRef.current);
            }
          }}
          title="Export canvas as image"
        >
          📷
        </button>
      </div>
      
      <canvas
        ref={canvasRef}
        width={canvasSize.width}
        height={canvasSize.height}
        className={`bike-canvas ${isDragging ? 'dragging' : ''}`}
        onClick={handleCanvasClick}
        onMouseMove={handleCanvasMouseMove}
        onMouseDown={handleCanvasMouseDown}
        onMouseUp={handleCanvasMouseUp}
        onMouseLeave={() => {
          setHoveredPartId(null);
          setIsDragging(false);
        }}
      />
      
      {hoveredPartId && !isDragging && (
        <div className="part-tooltip">
          Part: {getPartLabel(hoveredPartId)}
        </div>
      )}
    </div>
  );
};

export default BikeCanvas;