import { useState, useCallback } from 'react';
import axios, { AxiosRequestConfig } from 'axios';
import { ApiResponse, RequestOptions, UseApiReturn, UseApiState, API_ENDPOINTS } from '../types';

export default function useApi<T = any>(): UseApiReturn<T> {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const request = useCallback(async (url: string, options: RequestOptions = {}): Promise<T | null> => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const axiosConfig: AxiosRequestConfig = {
        url: `${API_ENDPOINTS.BASE_URL}${url}`,
        method: options.method || 'GET',
        data: options.data,
        params: options.params,
        headers: options.headers,
        timeout: 10000, // 10 second timeout
      };

      const response = await axios(axiosConfig);
      const result: ApiResponse<T> = response.data;
      
      if (result.success) {
        setState(prev => ({ ...prev, data: result.data || null, loading: false }));
        return result.data || null;
      } else {
        throw new Error(result.error?.message || 'API request failed');
      }
    } catch (error: any) {
      let errorMessage = 'An error occurred';
      
      if (error.response?.data?.error?.message) {
        errorMessage = error.response.data.error.message;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setState(prev => ({ ...prev, error: errorMessage, loading: false }));
      return null;
    }
  }, []);

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);

  return {
    ...state,
    request,
    reset,
  };
}