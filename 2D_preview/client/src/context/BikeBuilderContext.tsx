import React, { createContext, useContext, ReactNode } from 'react';
import { AppState, Part, Category, Assembly } from '../types';
import useBikeBuilder from '../hooks/useBikeBuilder';

interface BikeBuilderContextType extends AppState {
  loadCategories: () => Promise<void>;
  loadPartsByCategory: (categoryId: string) => Promise<void>;
  addPartToAssembly: (part: Part) => void;
  removePartFromAssembly: (partId: string) => void;
  movePartInAssembly: (partId: string, position: { x: number; y: number }) => void;
  saveAssembly: () => Promise<Assembly | null>;
  resetAssembly: () => void;
}

const BikeBuilderContext = createContext<BikeBuilderContextType | undefined>(undefined);

interface BikeBuilderProviderProps {
  children: ReactNode;
}

export function BikeBuilderProvider({ children }: BikeBuilderProviderProps) {
  const bikeBuilderState = useBikeBuilder();

  return (
    <BikeBuilderContext.Provider value={bikeBuilderState}>
      {children}
    </BikeBuilderContext.Provider>
  );
}

export function useBikeBuilderContext() {
  const context = useContext(BikeBuilderContext);
  if (context === undefined) {
    throw new Error('useBikeBuilderContext must be used within a BikeBuilderProvider');
  }
  return context;
}

export default BikeBuilderContext;