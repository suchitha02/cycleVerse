// API-specific type definitions

export interface ApiEndpoints {
  // Parts endpoints
  PARTS_CATEGORIES: '/parts/categories';
  PARTS_BY_CATEGORY: '/parts/category/:categoryId';
  PARTS_DETAIL: '/parts/:id';
  PARTS_SEARCH: '/parts';
  
  // Assembly endpoints
  ASSEMBLY_CREATE: '/assembly';
  ASSEMBLY_DETAIL: '/assembly/:id';
  ASSEMBLY_UPDATE: '/assembly/:id';
  ASSEMBLY_DELETE: '/assembly/:id';
  ASSEMBLY_LIST: '/assembly';
  
  // Scraper endpoints
  SCRAPER_TRIGGER: '/scraper/scrape';
  SCRAPER_STATUS: '/scraper/status';
  
  // Health check
  HEALTH: '/health';
}

export interface ApiError {
  code: string;
  message: string;
  details?: any;
  statusCode?: number;
}

export interface ApiRequestConfig {
  baseURL?: string;
  timeout?: number;
  headers?: Record<string, string>;
  withCredentials?: boolean;
}

export interface ScrapingStatus {
  categories: number;
  parts: number;
  lastUpdated: string | null;
  isRunning?: boolean;
}

export interface ScrapingResult {
  categories: number;
  parts: number;
  message: string;
  duration?: number;
  errors?: string[];
}