import React, { useState, useEffect, useRef } from 'react';
import './SimpleBikeBuilder.css';

interface Part {
  _id: string;
  name: string;
  category: string;
  imageUrl: string;
  price: number;
  weight: number;
}

interface SelectedPart {
  part: Part;
  position: { x: number; y: number };
  zIndex: number;
  scale: number;
  rotation: number;
}

interface AttachmentPoints {
  handlebar: { x: number; y: number };
  front_wheel: { x: number; y: number };
  back_wheel: { x: number; y: number };
  saddle: { x: number; y: number };
  front_brake: { x: number; y: number };
  back_brake: { x: number; y: number };
}

interface FrameData {
  frame_name: string;
  attachment_points: AttachmentPoints;
}

interface Category {
  _id: string;
  name: string;
  displayName: string;
  partCount: number;
}

// Sample parts data for immediate loading - moved outside component to prevent recreation
const samplePartsByCategory: Record<string, Part[]> = {
    frames: [
      {
        _id: 'frame-1',
        name: 'Bronson Carbon Frame',
        category: 'frames',
        imageUrl: '/images/parts/frames/All-Mountain Mountain Bike Frames/Bronson_C_Frame-removebg-preview.png',
        price: 1999.99,
        weight: 2.5
      },
      {
        _id: 'frame-2',
        name: 'Hightower Frame',
        category: 'frames',
        imageUrl: '/images/parts/frames/All-Mountain Mountain Bike Frames/HightowerFrame-removebg-preview.png',
        price: 899.99,
        weight: 3.2
      },
      {
        _id: 'frame-3',
        name: 'Stumpjumper S-Works',
        category: 'frames',
        imageUrl: '/images/parts/frames/All-Mountain Mountain Bike Frames/Stumpjumper_15_S-Works_Frame-removebg-preview.png',
        price: 599.99,
        weight: 4.1
      }
    ],
    'front-wheel': [
      {
        _id: 'front-wheel-1',
        name: 'Front Side Wheel',
        category: 'front-wheel',
        imageUrl: '/images/parts/front-wheels/FRONT-SIDE-removebg-preview.png',
        price: 450,
        weight: 1.8
      },
      {
        _id: 'front-wheel-2',
        name: 'S225500004 Front Wheel',
        category: 'front-wheel',
        imageUrl: '/images/parts/front-wheels/S225500004_05_large-removebg-preview.png',
        price: 320,
        weight: 2.2
      }
    ],
    'back-wheel': [
      {
        _id: 'back-wheel-1',
        name: 'Back Side Wheel',
        category: 'back-wheel',
        imageUrl: '/images/parts/back-wheels/FRONT-SIDE-removebg-preview.png',
        price: 450,
        weight: 1.8
      },
      {
        _id: 'back-wheel-2',
        name: 'S225500004 Back Wheel',
        category: 'back-wheel',
        imageUrl: '/images/parts/back-wheels/S225500004_05_large-removebg-preview.png',
        price: 320,
        weight: 2.2
      }
    ],
    handlebars: [
      {
        _id: 'handlebar-1',
        name: 'PNW Loam Carbon',
        category: 'handlebars',
        imageUrl: '/images/parts/handlebars/1_PNW-Loam-Carbon-removebg-preview.png',
        price: 180,
        weight: 0.3
      },
      {
        _id: 'handlebar-2',
        name: 'AEFFECT Handlebar',
        category: 'handlebars',
        imageUrl: '/images/parts/handlebars/2015_HBR35_AEFFECT-removebg-preview.png',
        price: 85,
        weight: 0.4
      },
      {
        _id: 'handlebar-3',
        name: 'Riser Handlebars - Steel',
        category: 'handlebars',
        imageUrl: '/images/placeholder.jpg',
        price: 65,
        weight: 0.5
      },
      {
        _id: 'handlebar-4',
        name: 'Bullhorn Handlebars - Carbon',
        category: 'handlebars',
        imageUrl: '/images/placeholder.jpg',
        price: 220,
        weight: 0.25
      },
      {
        _id: 'handlebar-5',
        name: 'Aero Handlebars - Carbon',
        category: 'handlebars',
        imageUrl: '/images/placeholder.jpg',
        price: 350,
        weight: 0.35
      }
    ],
    saddles: [
      {
        _id: 'saddle-1',
        name: 'Pro Skew Saddle',
        category: 'saddles',
        imageUrl: '/images/parts/saddles/SM_Pro_Skew_large-removebg-preview.png',
        price: 150,
        weight: 0.2
      },
      {
        _id: 'saddle-2',
        name: 'Chromag Saddle',
        category: 'saddles',
        imageUrl: '/images/parts/saddles/chromagblack-pink-removebg-preview.png',
        price: 80,
        weight: 0.4
      },
      {
        _id: 'saddle-3',
        name: 'Mountain Saddle - Durable',
        category: 'saddles',
        imageUrl: '/images/placeholder.jpg',
        price: 120,
        weight: 0.3
      },
      {
        _id: 'saddle-4',
        name: 'Touring Saddle - Leather',
        category: 'saddles',
        imageUrl: '/images/placeholder.jpg',
        price: 200,
        weight: 0.5
      }
    ],
    brakes: [
      {
        _id: 'brake-1',
        name: 'Maven Disc Brakes',
        category: 'brakes',
        imageUrl: '/images/parts/brakes/Mountain Bike Brakes/maven-brakes-removebg-preview.png',
        price: 280,
        weight: 0.8
      },
      {
        _id: 'brake-2',
        name: 'Hayes Dominion',
        category: 'brakes',
        imageUrl: '/images/parts/brakes/Mountain Bike Brakes/HayesDominion-removebg-preview.png',
        price: 120,
        weight: 0.4
      },
      {
        _id: 'brake-3',
        name: 'V-Brakes - Linear Pull',
        category: 'brakes',
        imageUrl: '/images/placeholder.jpg',
        price: 85,
        weight: 0.3
      },
      {
        _id: 'brake-4',
        name: 'Cantilever Brakes',
        category: 'brakes',
        imageUrl: '/images/placeholder.jpg',
        price: 95,
        weight: 0.35
      },
      {
        _id: 'brake-5',
        name: 'Disc Brakes - Mechanical',
        category: 'brakes',
        imageUrl: '/images/placeholder.jpg',
        price: 180,
        weight: 0.6
      },
      {
        _id: 'brake-6',
        name: 'Coaster Brakes',
        category: 'brakes',
        imageUrl: '/images/placeholder.jpg',
        price: 45,
        weight: 0.7
      }
    ],
    accessories: [
      {
        _id: 'acc-1',
        name: 'Bike Computer - GPS',
        category: 'accessories',
        imageUrl: '/images/placeholder.jpg',
        price: 250,
        weight: 0.1
      },
      {
        _id: 'acc-2',
        name: 'Water Bottle Cage',
        category: 'accessories',
        imageUrl: '/images/placeholder.jpg',
        price: 25,
        weight: 0.05
      },
      {
        _id: 'acc-3',
        name: 'Bike Light Set - LED',
        category: 'accessories',
        imageUrl: '/images/placeholder.jpg',
        price: 85,
        weight: 0.2
      },
      {
        _id: 'acc-4',
        name: 'Bike Lock - U-Lock',
        category: 'accessories',
        imageUrl: '/images/placeholder.jpg',
        price: 65,
        weight: 1.2
      },
      {
        _id: 'acc-5',
        name: 'Bike Pump - Portable',
        category: 'accessories',
        imageUrl: '/images/placeholder.jpg',
        price: 35,
        weight: 0.3
      },
      {
        _id: 'acc-6',
        name: 'Bike Bell - Classic',
        category: 'accessories',
        imageUrl: '/images/placeholder.jpg',
        price: 15,
        weight: 0.02
      }
    ],
    'supporters-in-front': [
      {
        _id: 'front-supp-1',
        name: 'SPT Ride Front Support',
        category: 'supporters-in-front',
        imageUrl: '/images/parts/front-supporters/2013_SPT_Ride_BLK_WHT_detail_large-removebg-preview.png',
        price: 120,
        weight: 0.8
      },
      {
        _id: 'front-supp-2',
        name: 'SPT TRB Front Support',
        category: 'supporters-in-front',
        imageUrl: '/images/parts/front-supporters/2014_SPT_TRB_detail-removebg-preview.png',
        price: 180,
        weight: 1.2
      },
      {
        _id: 'front-supp-3',
        name: 'Front Support 51476',
        category: 'supporters-in-front',
        imageUrl: '/images/parts/front-supporters/51476_large-removebg-preview.png',
        price: 95,
        weight: 0.9
      },
      {
        _id: 'front-supp-4',
        name: 'BG Front Support',
        category: 'supporters-in-front',
        imageUrl: '/images/parts/front-supporters/bg0591_e4746a7f-716e-49e1-910b-fc8ee9125d08_large-removebg-preview.png',
        price: 140,
        weight: 1.1
      },
      {
        _id: 'front-supp-5',
        name: 'HR Front Support',
        category: 'supporters-in-front',
        imageUrl: '/images/parts/front-supporters/hr4871_large-removebg-preview.png',
        price: 160,
        weight: 1.0
      }
    ],
    'supporters-in-back': [
      {
        _id: 'back-supp-1',
        name: 'SPT Ride Back Support',
        category: 'supporters-in-back',
        imageUrl: '/images/parts/back-supporters/2013_SPT_Ride_BLK_WHT_detail_large-removebg-preview.png',
        price: 125,
        weight: 0.9
      },
      {
        _id: 'back-supp-2',
        name: 'SPT TRB Back Support',
        category: 'supporters-in-back',
        imageUrl: '/images/parts/back-supporters/2014_SPT_TRB_detail-removebg-preview.png',
        price: 185,
        weight: 1.3
      },
      {
        _id: 'back-supp-3',
        name: 'Back Support 51476',
        category: 'supporters-in-back',
        imageUrl: '/images/parts/back-supporters/51476_large-removebg-preview.png',
        price: 100,
        weight: 1.0
      },
      {
        _id: 'back-supp-4',
        name: 'BG Back Support',
        category: 'supporters-in-back',
        imageUrl: '/images/parts/back-supporters/bg0591_e4746a7f-716e-49e1-910b-fc8ee9125d08_large-removebg-preview.png',
        price: 145,
        weight: 1.2
      },
      {
        _id: 'back-supp-5',
        name: 'HR Back Support',
        category: 'supporters-in-back',
        imageUrl: '/images/parts/back-supporters/hr4871_large-removebg-preview.png',
        price: 165,
        weight: 1.1
      }
    ]
  };

// Sample categories for immediate loading - moved outside component
const sampleCategories: Category[] = [
    {
      _id: '68fb5cc2e7275b7d4133e341', // API frame category ID
      name: 'frame',
      displayName: 'Frames',
      partCount: 32
    },
    {
      _id: 'front-wheel',
      name: 'front-wheel',
      displayName: 'Front Wheel',
      partCount: 2
    },
    {
      _id: 'back-wheel',
      name: 'back-wheel',
      displayName: 'Back Wheel',
      partCount: 2
    },
    {
      _id: 'supporters-in-front',
      name: 'supporters-in-front',
      displayName: 'Supporters in Front',
      partCount: 5
    },
    {
      _id: 'supporters-in-back',
      name: 'supporters-in-back',
      displayName: 'Supporters in Back',
      partCount: 5
    },
    {
      _id: '68fb5cc2e7275b7d4133e344', // API handlebars category ID
      name: 'handlebars',
      displayName: 'Handlebars',
      partCount: 10
    },
    {
      _id: '68fb5cc2e7275b7d4133e345', // API saddle category ID
      name: 'saddle',
      displayName: 'Saddles',
      partCount: 10
    },
    {
      _id: '68fb5cc2e7275b7d4133e346', // API brakes category ID
      name: 'brakes',
      displayName: 'Brakes',
      partCount: 20
    },
    {
      _id: '68fb5cc2e7275b7d4133e347', // API accessories category ID
      name: 'accessories',
      displayName: 'Accessories',
      partCount: 16
    }
  ];

const SimpleBikeBuilder: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [parts, setParts] = useState<Part[]>([]);
  const [selectedParts, setSelectedParts] = useState<SelectedPart[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentFrame, setCurrentFrame] = useState<FrameData | null>(null);
  const [draggedPart, setDraggedPart] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [selectedPartForEdit, setSelectedPartForEdit] = useState<string | null>(null);
  const [savedBuilds, setSavedBuilds] = useState<any[]>([]);
  const [showBuildsList, setShowBuildsList] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Load categories on mount
  useEffect(() => {
    loadCategories();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Load categories from API
  const loadCategories = async () => {
    try {
      console.log('Loading categories from API...');
      const response = await fetch('http://localhost:5001/api/parts-simple/categories');
      
      if (response.ok) {
        const apiResponse = await response.json();
        console.log('Categories API Response:', apiResponse);
        
        if (apiResponse.success && apiResponse.data) {
          const categoriesData = apiResponse.data;
          console.log('Categories loaded:', categoriesData.length, 'categories');
          setCategories(categoriesData);
          
          // Set first category as selected
          if (categoriesData.length > 0) {
            setSelectedCategory(categoriesData[0]._id);
          }
        } else {
          console.log('Unexpected categories API response, using sample categories');
          setCategories(sampleCategories);
          setSelectedCategory(sampleCategories[0]._id);
        }
      } else {
        console.log('Categories API failed, using sample categories');
        setCategories(sampleCategories);
        setSelectedCategory(sampleCategories[0]._id);
      }
    } catch (error) {
      console.error('Error loading categories:', error);
      console.log('Using sample categories as fallback');
      setCategories(sampleCategories);
      setSelectedCategory(sampleCategories[0]._id);
    }
  };

  // Load parts when categories or selected category changes
  useEffect(() => {
    if (categories.length > 0 && selectedCategory) {
      console.log('Loading parts for selected category:', selectedCategory);
      loadPartsForCategory(selectedCategory);
    }
  }, [categories, selectedCategory]); // eslint-disable-line react-hooks/exhaustive-deps

  // Load parts for a specific category
  const loadPartsForCategory = async (categoryId: string) => {
    try {
      setLoading(true);
      console.log('Loading parts for category:', categoryId);
      console.log('Available categories:', categories.map(c => ({ id: c._id, name: c.name })));
      
      // Find the category to get its name
      const category = categories.find(cat => cat._id === categoryId);
      if (!category) {
        console.log('Category not found:', categoryId, 'in categories:', categories);
        setParts([]);
        setLoading(false);
        return;
      }

      console.log('Found category:', category);

      // Check if this is one of our new custom categories
      const customCategories = ['front-wheel', 'back-wheel', 'supporters-in-front', 'supporters-in-back'];
      
      if (customCategories.includes(category.name)) {
        // Use sample data for our new categories
        console.log('Using sample data for custom category:', category.name);
        const categoryParts = samplePartsByCategory[category.name] || [];
        setParts(categoryParts);
        setLoading(false);
        return;
      }

      // For existing categories, use the category ID with API
      try {
        console.log('Making API call to:', `http://localhost:5001/api/parts-simple/category/${categoryId}`);
        const response = await fetch(`http://localhost:5001/api/parts-simple/category/${categoryId}`);
        console.log('API Response status:', response.status, response.statusText);
        
        if (response.ok) {
          const apiResponse = await response.json();
          console.log('API Response for', category.displayName, ':', apiResponse);
          
          // Handle the API response structure
          if (apiResponse.success && apiResponse.data) {
            const partsData = apiResponse.data.parts || apiResponse.data;
            console.log('API Parts loaded:', Array.isArray(partsData) ? partsData.length : 'Not an array', 'parts for', category.displayName);
            
            if (Array.isArray(partsData) && partsData.length > 0) {
              // Fix image paths (replace backslashes with forward slashes)
              const fixedParts = partsData.map((part: Part) => ({
                ...part,
                imageUrl: part.imageUrl.replace(/\\/g, '/')
              }));
              
              console.log('Setting parts:', fixedParts.length, 'parts');
              setParts(fixedParts);
            } else {
              console.log('No parts found in API response or empty array, using sample parts');
              const categoryParts = samplePartsByCategory[category.name] || [];
              console.log('Using sample parts:', categoryParts.length, 'parts for category:', category.name);
              setParts(categoryParts);
            }
          } else {
            console.log('Unexpected API response format, using sample parts');
            const categoryParts = samplePartsByCategory[category.name] || [];
            console.log('Using sample parts:', categoryParts.length, 'parts');
            setParts(categoryParts);
          }
        } else {
          console.log('API failed for', category.displayName, 'status:', response.status, ', using sample parts');
          const categoryParts = samplePartsByCategory[category.name] || [];
          console.log('Using sample parts:', categoryParts.length, 'parts');
          setParts(categoryParts);
        }
      } catch (apiError) {
        console.error('API Error for', category.displayName, ':', apiError);
        console.log('Using sample parts as fallback');
        const categoryParts = samplePartsByCategory[category.name] || [];
        console.log('Using sample parts:', categoryParts.length, 'parts');
        setParts(categoryParts);
      }
    } catch (error) {
      console.error('Error loading parts:', error);
      // Always provide fallback sample parts
      const category = categories.find(cat => cat._id === categoryId);
      const categoryParts = samplePartsByCategory[category?.name || 'frames'] || [];
      console.log('Error fallback: Using sample parts:', categoryParts.length, 'parts');
      setParts(categoryParts);
    } finally {
      setLoading(false);
    }
  };

  // Handle category click
  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    loadPartsForCategory(categoryId);
  };

  // Handle part click to add to assembly
  const handlePartClick = (part: Part) => {
    // Simple positioning for assembly console
    const canvasCenter = { x: 400, y: 300 }; // Center of assembly area
    
    // Categories that allow multiple parts or have specific positioning
    const multipleAllowedCategories = ['brakes', 'accessories'];
    const wheelCategories = ['front-wheel', 'back-wheel'];
    const supporterCategories = ['supporters-in-front', 'supporters-in-back'];
    
    let filteredParts;
    if (multipleAllowedCategories.includes(part.category)) {
      // For brakes and accessories, allow multiple parts
      filteredParts = selectedParts;
    } else if (wheelCategories.includes(part.category) || supporterCategories.includes(part.category)) {
      // For wheels and supporters, allow one of each type (front and back are different)
      filteredParts = selectedParts;
    } else {
      // For single parts (frame, handlebars, saddles), replace existing
      filteredParts = selectedParts.filter(sp => sp.part.category !== part.category);
    }
    
    // Calculate position based on category - using simple, guaranteed visible positions
    let position = { x: 200, y: 200 }; // Default safe position
    
    // Count existing parts of the same category for positioning
    const existingPartsOfSameCategory = filteredParts.filter(p => p.part.category === part.category);
    const totalExistingParts = filteredParts.length;
    
    // Simple grid positioning to ensure all parts are visible
    const gridX = 150 + (totalExistingParts % 4) * 120; // 4 parts per row
    const gridY = 150 + Math.floor(totalExistingParts / 4) * 120; // New row every 4 parts
    
    switch (part.category) {
      case 'frames':
        position = { x: 300, y: 250 }; // Center position
        break;
      case 'front-wheel':
        position = { x: 150, y: 350 }; // Left side, visible area
        break;
      case 'back-wheel':
        position = { x: 450, y: 350 }; // Right side, closer to center
        break;
      case 'supporters-in-front':
        position = { x: 200, y: 300 }; // Left side, middle
        break;
      case 'supporters-in-back':
        position = { x: 400, y: 300 }; // Right side, middle
        break;
      case 'handlebars':
        position = { x: 250, y: 150 }; // Upper left
        break;
      case 'saddles':
        position = { x: 350, y: 150 }; // Upper right
        break;
      case 'brakes':
        position = { x: 100 + (existingPartsOfSameCategory.length * 80), y: 200 }; // Horizontal line
        break;
      case 'accessories':
        position = { x: 100 + (existingPartsOfSameCategory.length * 80), y: 450 }; // Bottom horizontal line
        break;
      default:
        position = { x: gridX, y: gridY }; // Grid position for any other parts
    }
    
    console.log('Calculated position for', part.category, ':', position);
    
    const newSelectedPart: SelectedPart = {
      part,
      position,
      zIndex: getZIndexForCategory(part.category),
      scale: 1.0,
      rotation: 0
    };
    
    console.log('Adding part to assembly:', part.name, 'category:', part.category);
    console.log('Position:', position, 'Z-index:', getZIndexForCategory(part.category));
    console.log('Existing parts of same category:', existingPartsOfSameCategory.length);
    console.log('Filtered parts before adding:', filteredParts.length);
    console.log('Total parts after adding:', filteredParts.length + 1);
    
    const updatedParts = [...filteredParts, newSelectedPart];
    console.log('All parts after update:', updatedParts.map(p => ({ name: p.part.name, category: p.part.category, position: p.position, zIndex: p.zIndex })));
    setSelectedParts(updatedParts);
  };

  // Get z-index for proper layering - simplified
  const getZIndexForCategory = (category: string): number => {
    // Use simple incremental z-index to avoid layering issues
    return 10; // All parts at same level for now
  };

  // Save build function
  const saveBuild = async () => {
    try {
      const buildData = {
        name: `My Bike Build ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`,
        parts: selectedParts,
        frame: currentFrame,
        stats: {
          totalParts: selectedParts.length,
          totalPrice: selectedParts.reduce((sum, sp) => sum + sp.part.price, 0),
          totalWeight: selectedParts.reduce((sum, sp) => sum + sp.part.weight, 0),
          buildProgress: getBuildProgress()
        }
      };

      console.log('Saving build:', buildData);
      
      const response = await fetch('http://localhost:5001/api/builds', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(buildData)
      });

      const result = await response.json();
      
      if (result.success) {
        alert('Build saved successfully to database!');
        console.log('Build saved with ID:', result.data._id);
      } else {
        throw new Error(result.message || 'Failed to save build');
      }
    } catch (error) {
      console.error('Error saving build:', error);
      alert('Failed to save build. Please check server connection.');
    }
  };

  // Export bike as image
  const exportBike = () => {
    const canvas = canvasRef.current;
    if (!canvas) {
      alert('Canvas not available for export');
      return;
    }
    
    try {
      // Export canvas as image
      const dataURL = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `bike-build-${new Date().toISOString().split('T')[0]}.png`;
      link.href = dataURL;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      console.log('Bike configuration exported successfully');
      alert('Bike exported as image successfully!');
    } catch (error) {
      console.error('Export error:', error);
      alert('Failed to export bike. Please try again.');
    }
  };

  // Calculate build progress
  const getBuildProgress = (): number => {
    const presentCategories = selectedParts.map(p => p.part.category);
    let progress = 0;
    
    console.log('Calculating progress for categories:', presentCategories);
    
    // Check for frames (20%)
    if (presentCategories.includes('frames')) {
      progress += 20;
      console.log('Frames found, progress:', progress);
    }
    
    // Check for handlebars (20%)
    if (presentCategories.includes('handlebars')) {
      progress += 20;
      console.log('Handlebars found, progress:', progress);
    }
    
    // Check for saddles (20%)
    if (presentCategories.includes('saddles')) {
      progress += 20;
      console.log('Saddles found, progress:', progress);
    }
    
    // Check for wheels (20% for having any wheel)
    if (presentCategories.includes('front-wheels') || presentCategories.includes('back-wheels') || presentCategories.includes('wheels')) {
      progress += 20;
      console.log('Wheels found, progress:', progress);
    }
    
    // Check for supporters (20% for having any supporter)
    if (presentCategories.includes('front-supporters') || presentCategories.includes('back-supporters')) {
      progress += 20;
      console.log('Supporters found, progress:', progress);
    }
    
    console.log('Final build progress:', progress);
    return Math.round(progress);
  };

  // Drag and drop handlers
  const handleMouseDown = (e: React.MouseEvent, partId: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Select the part for editing
    setSelectedPartForEdit(partId);
    
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    
    setDraggedPart(partId);
    setDragOffset({ x: offsetX, y: offsetY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (draggedPart) {
      e.preventDefault();
      const canvasRect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const newX = e.clientX - canvasRect.left - dragOffset.x;
      const newY = e.clientY - canvasRect.top - dragOffset.y;
      
      setSelectedParts(prev => 
        prev.map(sp => 
          sp.part._id === draggedPart 
            ? { ...sp, position: { x: newX, y: newY } }
            : sp
        )
      );
    }
  };

  const handleMouseUp = () => {
    setDraggedPart(null);
    setDragOffset({ x: 0, y: 0 });
  };

  const handleDoubleClick = (partId: string) => {
    setSelectedParts(selectedParts.filter(sp => sp.part._id !== partId));
    // Clear selection if the deleted part was selected
    if (selectedPartForEdit === partId) {
      setSelectedPartForEdit(null);
    }
  };

  // Handle scale change for selected part
  const handleScaleChange = (newScale: number) => {
    if (!selectedPartForEdit) return;
    
    setSelectedParts(prev => 
      prev.map(sp => 
        sp.part._id === selectedPartForEdit 
          ? { ...sp, scale: newScale }
          : sp
      )
    );
  };

  // Handle rotation change for selected part
  const handleRotationChange = (newRotation: number) => {
    if (!selectedPartForEdit) return;
    
    setSelectedParts(prev => 
      prev.map(sp => 
        sp.part._id === selectedPartForEdit 
          ? { ...sp, rotation: newRotation }
          : sp
      )
    );
  };

  // Get the currently selected part data
  const getSelectedPartData = () => {
    if (!selectedPartForEdit) return null;
    return selectedParts.find(sp => sp.part._id === selectedPartForEdit);
  };

  return (
    <div className="simple-bike-builder">
      {/* Header */}
      <header className="bike-builder-header">
        <div className="header-content">
          <div className="header-title">
            <h1>CycleVerse Pro</h1>
            <p>Advanced 2D Bike Configurator</p>
          </div>
          <div className="header-actions">
            <button 
              className="header-btn header-btn-secondary"
              onClick={() => setSelectedParts([])}
              disabled={selectedParts.length === 0}
            >
              Clear All
            </button>
            <button 
              className="header-btn header-btn-primary"
              onClick={saveBuild}
              disabled={selectedParts.length === 0}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19,21H5a2,2,0,0,1-2-2V5a2,2,0,0,1,2-2H16l3,3V19A2,2,0,0,1,19,21Z"></path>
                <polyline points="17,21 17,13 7,13 7,21"></polyline>
                <polyline points="7,3 7,8 15,8"></polyline>
              </svg>
              Save Design
            </button>
            <button 
              className="header-btn header-btn-gradient"
              onClick={exportBike}
              disabled={selectedParts.length === 0}
            >
              Export Build
            </button>
          </div>
        </div>
      </header>

      <div className="builder-content">
        {/* Left Panel - Categories and Parts */}
        <div className="left-panel">
          <h3>Categories</h3>
          <div className="categories">
            {categories.length === 0 ? (
              <div>No categories loaded</div>
            ) : (
              categories.map((category) => (
                <button
                  key={category._id}
                  className={`category-btn ${selectedCategory === category._id ? 'active' : ''}`}
                  onClick={() => handleCategoryClick(category._id)}
                >
                  <span>{category.displayName || category.name}</span>
                  <span className="category-count">({category.partCount})</span>
                </button>
              ))
            )}
          </div>

          {/* Parts Section */}
          <div className="parts-section">
            <h3>
              {categories.find(cat => cat._id === selectedCategory)?.displayName || 'Parts'}
            </h3>
            
            {loading ? (
              <div className="loading">
                <div>Loading parts...</div>
                <div style={{ fontSize: '12px', marginTop: '8px', opacity: 0.7 }}>
                  Fetching from server...
                </div>
              </div>
            ) : (
              <div className="parts-grid">
                {Array.isArray(parts) && parts.length > 0 ? parts.map((part) => (
                  <div
                    key={part._id}
                    className="part-thumbnail"
                    onClick={() => handlePartClick(part)}
                    title={`${part.name} - $${part.price} - ${part.weight}kg`}
                  >
                    <img 
                      src={`http://localhost:5001${part.imageUrl}`}
                      alt={part.name}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'http://localhost:5001/images/placeholder.jpg';
                      }}
                    />
                    <p>${part.price}</p>
                  </div>
                )) : (
                  <div className="no-parts">
                    {parts.length === 0 ? (
                      <>
                        <div>No parts found in this category</div>
                        <div style={{ fontSize: '12px', marginTop: '8px', opacity: 0.7 }}>
                          Try selecting a different category or check server connection
                        </div>
                      </>
                    ) : (
                      <>
                        <div>Loading error</div>
                        <div style={{ fontSize: '12px', marginTop: '8px', opacity: 0.7 }}>
                          Parts: {parts.length} | Category: {selectedCategory} | Categories: {categories.length}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="main-content">
          <div 
            className="assembly-area"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onClick={(e) => {
              // Deselect part when clicking on empty space
              if (e.target === e.currentTarget) {
                setSelectedPartForEdit(null);
              }
            }}
          >
            <div className="bike-canvas">

              
              {selectedParts.length > 0 ? (
                <>
                  {selectedParts.map((selectedPart, index) => (
                      <div
                        key={selectedPart.part._id}
                        className={`assembled-part ${draggedPart === selectedPart.part._id ? 'dragging' : ''} ${selectedPartForEdit === selectedPart.part._id ? 'selected' : ''}`}
                        style={{
                          left: selectedPart.position.x - 50,
                          top: selectedPart.position.y - 50,
                          transform: `scale(${selectedPart.scale}) rotate(${selectedPart.rotation}deg)`,
                          zIndex: selectedPart.zIndex
                        }}
                        onMouseDown={(e) => handleMouseDown(e, selectedPart.part._id)}
                        onDoubleClick={() => handleDoubleClick(selectedPart.part._id)}
                        title={`${selectedPart.part.name} - ${selectedPart.part.category}`}
                      >
                        <img
                          src={`http://localhost:5001${selectedPart.part.imageUrl}`}
                          alt={selectedPart.part.name}
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'http://localhost:5001/images/placeholder.jpg';
                          }}
                        />
                      </div>
                    ))}
                </>
              ) : (
                <div className="empty-canvas">
                  <h3>Start Building Your Dream Bike</h3>
                  <p>Select parts from the categories on the left to start customizing your bike</p>
                  <p>Tip: Drag and drop parts to position them, double-click to remove</p>
                </div>
              )}
            </div>

            {/* Interaction Hint */}
            <div className="interaction-hint">
              <div className="hint-indicator"></div>
              <span>Drag to position • Click to select • Double-click to remove</span>
            </div>
            

          </div>
        </div>

        {/* Customization Panel */}
        <div className="customization-panel">
          <div className="panel-content">
            <div className="panel-header">
              <h2>Customize Your Bike</h2>
              <p>Design your perfect ride with premium components</p>
            </div>

            <div className="build-progress">
              <h4>Build Progress</h4>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${getBuildProgress()}%` }}
                ></div>
              </div>
              <div className="progress-text">{getBuildProgress()}% Complete</div>
            </div>

            {selectedPartForEdit && getSelectedPartData() && (
              <div className="part-controls">
                <h4>Part Controls</h4>
                <div className="selected-part-info">
                  <span className="part-name">{getSelectedPartData()?.part.name}</span>
                  <button 
                    className="deselect-btn"
                    onClick={() => setSelectedPartForEdit(null)}
                  >
                    ×
                  </button>
                </div>
                
                <div className="control-group">
                  <label className="control-label">
                    <span>Size: {Math.round((getSelectedPartData()?.scale || 1) * 100)}%</span>
                    <input
                      type="range"
                      min="0.5"
                      max="2"
                      step="0.1"
                      value={getSelectedPartData()?.scale || 1}
                      onChange={(e) => handleScaleChange(parseFloat(e.target.value))}
                      className="control-slider"
                    />
                  </label>
                </div>

                <div className="control-group">
                  <label className="control-label">
                    <span>Rotation: {Math.round(getSelectedPartData()?.rotation || 0)}°</span>
                    <input
                      type="range"
                      min="0"
                      max="360"
                      step="5"
                      value={getSelectedPartData()?.rotation || 0}
                      onChange={(e) => handleRotationChange(parseFloat(e.target.value))}
                      className="control-slider"
                    />
                  </label>
                </div>

                <div className="control-actions">
                  <button 
                    className="control-btn reset-btn"
                    onClick={() => {
                      handleScaleChange(1);
                      handleRotationChange(0);
                    }}
                  >
                    Reset
                  </button>
                  <button 
                    className="control-btn remove-btn"
                    onClick={() => handleDoubleClick(selectedPartForEdit)}
                  >
                    Remove Part
                  </button>
                </div>
              </div>
            )}

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <div className="stat-info">
                  <span className="stat-label">Parts</span>
                  <span className="stat-value">{selectedParts.length}</span>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="1" x2="12" y2="23"></line>
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                  </svg>
                </div>
                <div className="stat-info">
                  <span className="stat-label">Total Price</span>
                  <span className="stat-value">${selectedParts.reduce((sum, sp) => sum + sp.part.price, 0).toFixed(2)}</span>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                  </svg>
                </div>
                <div className="stat-info">
                  <span className="stat-label">Weight</span>
                  <span className="stat-value">{selectedParts.reduce((sum, sp) => sum + sp.part.weight, 0).toFixed(1)}kg</span>
                </div>
              </div>
            </div>

            <div className="panel-footer">
              <div className="price-summary">
                <div className="price-row">
                  <span>Base Price</span>
                  <span>${selectedParts.reduce((sum, sp) => sum + sp.part.price, 0).toFixed(2)}</span>
                </div>
                <button 
                  className="configure-btn"
                  onClick={exportBike}
                  disabled={selectedParts.length === 0}
                >
                  Export Configuration
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden Canvas for Export */}
      <canvas 
        ref={canvasRef} 
        width={800} 
        height={600} 
        style={{ display: 'none' }}
      />
    </div>
  );
};

export default SimpleBikeBuilder;