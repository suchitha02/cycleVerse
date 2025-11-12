import { Assembly } from '../types';

const STORAGE_KEY = 'bike-builder-assemblies';

export interface SavedAssembly extends Assembly {
  savedAt: string;
  thumbnail?: string;
}

export class LocalStorageManager {
  static saveAssembly(assembly: Assembly, thumbnail?: string): void {
    try {
      const savedAssemblies = this.getSavedAssemblies();
      const savedAssembly: SavedAssembly = {
        ...assembly,
        savedAt: new Date().toISOString(),
        thumbnail
      };
      
      // Add or update assembly
      const existingIndex = savedAssemblies.findIndex(a => a._id === assembly._id);
      if (existingIndex >= 0) {
        savedAssemblies[existingIndex] = savedAssembly;
      } else {
        savedAssemblies.push(savedAssembly);
      }
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedAssemblies));
    } catch (error) {
      console.error('Failed to save assembly to localStorage:', error);
    }
  }

  static getSavedAssemblies(): SavedAssembly[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Failed to load assemblies from localStorage:', error);
      return [];
    }
  }

  static deleteAssembly(assemblyId: string): void {
    try {
      const savedAssemblies = this.getSavedAssemblies();
      const filtered = savedAssemblies.filter(a => a._id !== assemblyId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    } catch (error) {
      console.error('Failed to delete assembly from localStorage:', error);
    }
  }

  static loadAssembly(assemblyId: string): SavedAssembly | null {
    try {
      const savedAssemblies = this.getSavedAssemblies();
      return savedAssemblies.find(a => a._id === assemblyId) || null;
    } catch (error) {
      console.error('Failed to load assembly from localStorage:', error);
      return null;
    }
  }

  static clearAllAssemblies(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear assemblies from localStorage:', error);
    }
  }
}