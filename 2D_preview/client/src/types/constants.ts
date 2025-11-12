// Application constants and configuration types

export const PART_CATEGORIES = {
  FRAME: 'frame',
  WHEELS: 'wheels',
  HANDLEBARS: 'handlebars',
  SADDLE: 'saddle',
  BRAKES: 'brakes',
  TYRES: 'tyres',
  ACCESSORIES: 'accessories',
} as const;

export const API_ENDPOINTS = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:5001/api',
  PARTS: {
    CATEGORIES: '/parts/categories',
    BY_CATEGORY: '/parts/category',
    DETAIL: '/parts',
    SEARCH: '/parts',
  },
  ASSEMBLY: {
    CREATE: '/assembly',
    DETAIL: '/assembly',
    UPDATE: '/assembly',
    DELETE: '/assembly',
    LIST: '/assembly',
  },
  SCRAPER: {
    TRIGGER: '/scraper/scrape',
    STATUS: '/scraper/status',
  },
  HEALTH: '/health',
} as const;

export const CANVAS_CONFIG = {
  DEFAULT_WIDTH: 800,
  DEFAULT_HEIGHT: 600,
  MIN_ZOOM: 0.1,
  MAX_ZOOM: 3.0,
  ZOOM_STEP: 0.1,
  GRID_SIZE: 20,
  BACKGROUND_COLOR: '#f5f5f5',
} as const;

export const PART_POSITIONS = {
  frame: { x: 400, y: 300, zIndex: 1 },
  wheels: { x: 200, y: 450, zIndex: 2 },
  handlebars: { x: 350, y: 200, zIndex: 3 },
  saddle: { x: 500, y: 250, zIndex: 3 },
  brakes: { x: 300, y: 350, zIndex: 4 },
  tyres: { x: 200, y: 450, zIndex: 2 },
  accessories: { x: 450, y: 350, zIndex: 4 },
} as const;

export const ANIMATION_CONFIG = {
  DEFAULT_DURATION: 300,
  EASING: {
    LINEAR: 'linear',
    EASE_IN: 'ease-in',
    EASE_OUT: 'ease-out',
    EASE_IN_OUT: 'ease-in-out',
  },
} as const;

export const DRAG_TYPES = {
  PART: 'part',
  ASSEMBLY_PART: 'assembly-part',
} as const;

export const ERROR_CODES = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  UNAUTHORIZED: 'UNAUTHORIZED',
  SERVER_ERROR: 'SERVER_ERROR',
  SCRAPING_ERROR: 'SCRAPING_ERROR',
} as const;

export const LOADING_STATES = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error',
} as const;

export type PartCategoryType = typeof PART_CATEGORIES[keyof typeof PART_CATEGORIES];
export type LoadingStateType = typeof LOADING_STATES[keyof typeof LOADING_STATES];
export type ErrorCodeType = typeof ERROR_CODES[keyof typeof ERROR_CODES];
export type DragTypeType = typeof DRAG_TYPES[keyof typeof DRAG_TYPES];