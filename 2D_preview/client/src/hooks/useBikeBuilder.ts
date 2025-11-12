import { useState, useCallback, useEffect } from 'react';
import { 
  Part, 
  Category, 
  Assembly, 
  AppState, 
  UseBikeBuilderReturn,
  LoadingState,
  CanvasPosition 
} from '../types';
import useApi from './useApi';
import { LocalStorageManager } from '../utils/localStorage';

export default function useBikeBuilder(): UseBikeBuilderReturn {
  const [state, setState] = useState<AppState>({
    categories: [],
    parts: [],
    selectedCategory: '',
    currentAssembly: {
      _id: '',
      name: 'My Custom Bike',
      parts: [],
      totalPrice: 0,
      totalWeight: 0,
      isComplete: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    loading: LoadingState.IDLE,
    error: null,
  });

  const categoriesApi = useApi<Category[]>();
  const partsApi = useApi<Part[]>();
  const assemblyApi = useApi<Assembly>();

  // Load categories on mount
  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = useCallback(async () => {
    setState(prev => ({ ...prev, loading: LoadingState.LOADING, error: null }));
    
    const categories = await categoriesApi.request('/parts/categories');
    if (categories) {
      setState(prev => ({
        ...prev,
        categories,
        selectedCategory: categories.length > 0 ? categories[0]._id : '',
        loading: LoadingState.SUCCESS,
      }));
    } else {
      setState(prev => ({
        ...prev,
        error: categoriesApi.error,
        loading: LoadingState.ERROR,
      }));
    }
  }, [categoriesApi]);

  const loadPartsByCategory = useCallback(async (categoryId: string) => {
    setState(prev => ({ ...prev, loading: LoadingState.LOADING, error: null }));
    
    const parts = await partsApi.request(`/parts/category/${categoryId}`);
    if (parts) {
      setState(prev => ({
        ...prev,
        parts,
        selectedCategory: categoryId,
        loading: LoadingState.SUCCESS,
      }));
    } else {
      setState(prev => ({
        ...prev,
        error: partsApi.error,
        loading: LoadingState.ERROR,
      }));
    }
  }, [partsApi]);

  const addPartToAssembly = useCallback((part: Part) => {
    setState(prev => {
      // Remove existing part of same category
      const filteredParts = prev.currentAssembly.parts.filter(
        p => {
          // Find the part data to compare categories
          const existingPart = prev.parts.find(part => part._id === p.partId);
          return existingPart?.category !== part.category;
        }
      );

      // Add new part
      const updatedParts = [
        ...filteredParts,
        { 
          partId: part._id, 
          position: { x: part.position.x, y: part.position.y },
          rotation: 0
        },
      ];

      return {
        ...prev,
        currentAssembly: {
          ...prev.currentAssembly,
          parts: updatedParts,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const removePartFromAssembly = useCallback((partId: string) => {
    setState(prev => ({
      ...prev,
      currentAssembly: {
        ...prev.currentAssembly,
        parts: prev.currentAssembly.parts.filter(p => p.partId !== partId),
        updatedAt: new Date().toISOString(),
      },
    }));
  }, []);

  const movePartInAssembly = useCallback((partId: string, position: CanvasPosition) => {
    setState(prev => ({
      ...prev,
      currentAssembly: {
        ...prev.currentAssembly,
        parts: prev.currentAssembly.parts.map(p =>
          p.partId === partId ? { ...p, position } : p
        ),
        updatedAt: new Date().toISOString(),
      },
    }));
  }, []);

  const saveAssembly = useCallback(async () => {
    // Save to localStorage first
    LocalStorageManager.saveAssembly(state.currentAssembly);
    
    // Also try to save to server
    const result = await assemblyApi.request('/assembly', {
      method: 'POST',
      data: state.currentAssembly,
    });
    
    if (result) {
      setState(prev => ({
        ...prev,
        currentAssembly: result,
      }));
      return result;
    }
    
    // Return current assembly if server save failed but localStorage succeeded
    return state.currentAssembly;
  }, [assemblyApi, state.currentAssembly]);

  const loadAssembly = useCallback(async (assemblyId: string) => {
    setState(prev => ({ ...prev, loading: LoadingState.LOADING, error: null }));
    
    const assembly = await assemblyApi.request(`/assembly/${assemblyId}`);
    if (assembly) {
      setState(prev => ({
        ...prev,
        currentAssembly: assembly,
        loading: LoadingState.SUCCESS,
      }));
    } else {
      setState(prev => ({
        ...prev,
        error: assemblyApi.error,
        loading: LoadingState.ERROR,
      }));
    }
  }, [assemblyApi]);

  const resetAssembly = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentAssembly: {
        _id: '',
        name: 'My Custom Bike',
        parts: [],
        totalPrice: 0,
        totalWeight: 0,
        isComplete: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    }));
  }, []);

  return {
    ...state,
    loadCategories,
    loadPartsByCategory,
    addPartToAssembly,
    removePartFromAssembly,
    movePartInAssembly,
    saveAssembly,
    loadAssembly,
    resetAssembly,
  };
}