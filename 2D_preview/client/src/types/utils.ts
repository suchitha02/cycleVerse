// Utility types for TypeScript

// Make all properties optional
export type Partial<T> = {
  [P in keyof T]?: T[P];
};

// Make all properties required
export type Required<T> = {
  [P in keyof T]-?: T[P];
};

// Pick specific properties from a type
export type Pick<T, K extends keyof T> = {
  [P in K]: T[P];
};

// Omit specific properties from a type
export type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;

// Create a type with some properties optional
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

// Create a type with some properties required
export type RequiredBy<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

// Extract the type of array elements
export type ArrayElement<T> = T extends (infer U)[] ? U : never;

// Extract the return type of a function
export type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

// Extract the parameters of a function
export type Parameters<T> = T extends (...args: infer P) => any ? P : never;

// Create a union of all property names of type T
export type KeysOfType<T, U> = {
  [K in keyof T]: T[K] extends U ? K : never;
}[keyof T];

// Create a type that represents a deep partial
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Create a type that represents a deep readonly
export type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

// Create a type for form data
export type FormData<T> = {
  [K in keyof T]: T[K] extends string | number | boolean ? T[K] : string;
};

// Create a type for API responses
export type ApiResponseData<T> = {
  success: true;
  data: T;
  message?: string;
  timestamp: string;
};

export type ApiResponseError = {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: string;
};

export type ApiResponse<T> = ApiResponseData<T> | ApiResponseError;

// Type guards
export const isApiSuccess = <T>(response: ApiResponse<T>): response is ApiResponseData<T> => {
  return response.success === true;
};

export const isApiError = <T>(response: ApiResponse<T>): response is ApiResponseError => {
  return response.success === false;
};

// Branded types for better type safety
export type Brand<T, B> = T & { __brand: B };

export type PartId = Brand<string, 'PartId'>;
export type CategoryId = Brand<string, 'CategoryId'>;
export type AssemblyId = Brand<string, 'AssemblyId'>;

// Event handler types
export type EventHandler<T = Event> = (event: T) => void;
export type ChangeHandler<T = HTMLInputElement> = (event: React.ChangeEvent<T>) => void;
export type ClickHandler<T = HTMLElement> = (event: React.MouseEvent<T>) => void;
export type SubmitHandler<T = HTMLFormElement> = (event: React.FormEvent<T>) => void;

// Component prop types
export type ComponentProps<T> = T extends React.ComponentType<infer P> ? P : never;
export type ComponentRef<T> = T extends React.ComponentType<any> ? React.ComponentRef<T> : never;

// Async operation states
export type AsyncState<T, E = string> = 
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: E };

// Create a type for async operation results
export type AsyncResult<T, E = Error> = Promise<
  | { success: true; data: T }
  | { success: false; error: E }
>;

// Validation result types
export type ValidationResult<T> = 
  | { valid: true; data: T }
  | { valid: false; errors: string[] };

// Create a type for configuration objects
export type Config<T> = {
  [K in keyof T]: T[K] extends object ? Config<T[K]> : T[K];
};

// Create a type for environment variables
export type EnvVars = {
  REACT_APP_API_URL?: string;
  REACT_APP_ENV?: 'development' | 'production' | 'test';
  REACT_APP_DEBUG?: string;
};

// Create a type for theme configuration
export type ThemeConfig = {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    error: string;
    success: string;
    warning: string;
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  breakpoints: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
};