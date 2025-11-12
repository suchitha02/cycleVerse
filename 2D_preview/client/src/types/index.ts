// Type definitions for the bike builder application

// Re-export all types from other files
export * from './api';
export * from './canvas';
export * from './constants';
export * from './utils';

// Enums for better type safety
export enum PartCategory {
  FRAME = 'frame',
  WHEELS = 'wheels',
  HANDLEBARS = 'handlebars',
  SADDLE = 'saddle',
  BRAKES = 'brakes',
  TYRES = 'tyres',
  ACCESSORIES = 'accessories',
}

export enum LoadingState {
  IDLE = 'idle',
  LOADING = 'loading',
  SUCCESS = 'success',
  ERROR = 'error',
}

// Core data interfaces
export interface Part {
  _id: string;
  name: string;
  category: PartCategory;
  modelVariations: string[];
  imageUrl: string;
  specifications: Record<string, string>;
  position: {
    x: number;
    y: number;
    zIndex: number;
  };
  dimensions: {
    width: number;
    height: number;
  };
  price: number;
  weight: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  _id: string;
  name: string;
  displayName: string;
  description: string;
  sortOrder: number;
  partCount: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AssemblyPart {
  partId: string;
  position: {
    x: number;
    y: number;
  };
  rotation?: number;
}

export interface Assembly {
  _id: string;
  name: string;
  parts: AssemblyPart[];
  totalPrice: number;
  totalWeight: number;
  isComplete: boolean;
  createdAt: string;
  updatedAt: string;
}

// Application state interfaces
export interface AppState {
  categories: Category[];
  parts: Part[];
  selectedCategory: string;
  currentAssembly: Assembly;
  loading: LoadingState;
  error: string | null;
}

export interface UIState {
  sidebarOpen: boolean;
  selectedPart: Part | null;
  hoveredPart: Part | null;
  draggedPart: Part | null;
  zoomLevel: number;
  canvasOffset: {
    x: number;
    y: number;
  };
}

// API response interfaces
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: string;
}

export interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: {
    items: T[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      pages: number;
    };
  };
  timestamp: string;
}

// Component prop interfaces
export interface PartsPanelProps {
  categories: Category[];
  selectedCategory: string;
  onCategorySelect: (categoryId: string) => void;
  onPartSelect: (part: Part) => void;
  loading?: boolean;
}

export interface CategoryListProps {
  categories: Category[];
  selectedCategory: string;
  onCategorySelect: (categoryId: string) => void;
}

export interface PartsListProps {
  parts: Part[];
  onPartSelect: (part: Part) => void;
  loading?: boolean;
}

export interface PreviewAreaProps {
  assembly: Assembly;
  onPartRemove: (partId: string) => void;
  onPartReplace: (oldPartId: string, newPart: Part) => void;
  onPartMove: (partId: string, position: { x: number; y: number }) => void;
}

export interface BikeCanvasProps {
  assembly: Assembly;
  parts: Part[];
  onPartClick: (partId: string) => void;
  onPartDrop: (part: Part, position: { x: number; y: number }) => void;
  canvasSize: {
    width: number;
    height: number;
  };
}

// Drag and drop interfaces
export interface DragItem {
  type: string;
  part: Part;
}

export interface DropResult {
  position: {
    x: number;
    y: number;
  };
}

// Canvas and positioning interfaces
export interface CanvasPosition {
  x: number;
  y: number;
}

export interface CanvasDimensions {
  width: number;
  height: number;
}

export interface PartPositionConfig {
  category: PartCategory;
  basePosition: CanvasPosition;
  zIndex: number;
  anchorPoints: CanvasPosition[];
}

// Search and filter interfaces
export interface SearchFilters {
  category?: PartCategory;
  priceRange?: {
    min: number;
    max: number;
  };
  searchTerm?: string;
}

export interface SortOptions {
  field: 'name' | 'price' | 'weight' | 'createdAt';
  direction: 'asc' | 'desc';
}

// Hook return types
export interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export interface UseApiReturn<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  request: (url: string, options?: RequestOptions) => Promise<T | null>;
  reset: () => void;
}

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  data?: any;
  params?: Record<string, any>;
  headers?: Record<string, string>;
}

export interface UseBikeBuilderReturn extends AppState {
  loadCategories: () => Promise<void>;
  loadPartsByCategory: (categoryId: string) => Promise<void>;
  addPartToAssembly: (part: Part) => void;
  removePartFromAssembly: (partId: string) => void;
  movePartInAssembly: (partId: string, position: CanvasPosition) => void;
  saveAssembly: () => Promise<Assembly | null>;
  loadAssembly: (assemblyId: string) => Promise<void>;
  resetAssembly: () => void;
}

// Utility types
export type PartWithPopulatedData = Part & {
  categoryData?: Category;
};

export type AssemblyWithParts = Assembly & {
  populatedParts: (AssemblyPart & { partData: Part })[];
};

// Event handler types
export type PartSelectHandler = (part: Part) => void;
export type CategorySelectHandler = (categoryId: string) => void;
export type PartMoveHandler = (partId: string, position: CanvasPosition) => void;
export type PartRemoveHandler = (partId: string) => void;