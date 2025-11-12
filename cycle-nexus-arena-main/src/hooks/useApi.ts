import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import * as api from '@/lib/api';

// Builds hooks
export const useBuilds = (params?: {
  page?: number;
  limit?: number;
  category?: string;
  sort?: string;
  search?: string;
}) => {
  return useQuery({
    queryKey: ['builds', params],
    queryFn: () => api.getBuilds(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useBuild = (id: string) => {
  return useQuery({
    queryKey: ['build', id],
    queryFn: () => api.getBuild(id),
    enabled: !!id,
  });
};

export const useLikeBuild = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: api.likeBuild,
    onSuccess: (data, buildId) => {
      // Update the builds cache
      queryClient.setQueryData(['builds'], (oldData: any) => {
        if (!oldData) return oldData;
        
        return {
          ...oldData,
          builds: oldData.builds.map((build: any) => 
            build._id === buildId 
              ? { ...build, likes: data.likes }
              : build
          )
        };
      });
      
      // Update individual build cache
      queryClient.setQueryData(['build', buildId], (oldData: any) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          build: { ...oldData.build, likes: data.likes }
        };
      });
      
      toast.success(data.liked ? 'Build liked!' : 'Build unliked!');
    },
    onError: (error: Error) => {
      toast.error(`Failed to like build: ${error.message}`);
    },
  });
};

export const useCreateBuild = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: api.createBuild,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['builds'] });
      toast.success('Build created successfully!');
    },
    onError: (error: Error) => {
      toast.error(`Failed to create build: ${error.message}`);
    },
  });
};

// Challenges hooks
export const useChallenges = (params?: {
  status?: string;
  category?: string;
  page?: number;
  limit?: number;
}) => {
  return useQuery({
    queryKey: ['challenges', params],
    queryFn: () => api.getChallenges(params),
    staleTime: 5 * 60 * 1000,
  });
};

export const useActiveChallenges = () => {
  return useQuery({
    queryKey: ['challenges', 'active'],
    queryFn: api.getActiveChallenges,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

export const useUpcomingChallenges = () => {
  return useQuery({
    queryKey: ['challenges', 'upcoming'],
    queryFn: api.getUpcomingChallenges,
    staleTime: 5 * 60 * 1000,
  });
};

export const useRegisterForChallenge = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: api.registerForChallenge,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['challenges'] });
      toast.success('Successfully registered for challenge!');
    },
    onError: (error: Error) => {
      toast.error(`Registration failed: ${error.message}`);
    },
  });
};

// Badges hooks
export const useBadges = () => {
  return useQuery({
    queryKey: ['badges'],
    queryFn: api.getBadges,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useUserBadges = (userId: string) => {
  return useQuery({
    queryKey: ['badges', 'user', userId],
    queryFn: () => api.getUserBadges(userId),
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
  });
};

// Leaderboard hooks
export const useLeaderboard = (params?: {
  region?: string;
  limit?: number;
  timeframe?: string;
}) => {
  return useQuery({
    queryKey: ['leaderboard', params],
    queryFn: () => api.getLeaderboard(params),
    staleTime: 2 * 60 * 1000,
  });
};

// User hooks
export const useCurrentUser = () => {
  return useQuery({
    queryKey: ['user', 'current'],
    queryFn: api.getCurrentUser,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
};

export const useUserProfile = (userId: string) => {
  return useQuery({
    queryKey: ['user', 'profile', userId],
    queryFn: () => api.getUserProfile(userId),
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
  });
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: api.updateUserProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      toast.success('Profile updated successfully!');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update profile: ${error.message}`);
    },
  });
};

// Auth hooks
export const useLogin = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: api.login,
    onSuccess: (data) => {
      api.setAuthToken(data.token);
      queryClient.setQueryData(['user', 'current'], { user: data.user });
      toast.success('Login successful!');
    },
    onError: (error: Error) => {
      toast.error(`Login failed: ${error.message}`);
    },
  });
};

export const useRegister = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: api.register,
    onSuccess: (data) => {
      api.setAuthToken(data.token);
      queryClient.setQueryData(['user', 'current'], { user: data.user });
      toast.success('Registration successful!');
    },
    onError: (error: Error) => {
      toast.error(`Registration failed: ${error.message}`);
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: api.logout,
    onSuccess: () => {
      api.setAuthToken(null);
      queryClient.clear();
      toast.success('Logged out successfully!');
    },
    onError: (error: Error) => {
      toast.error(`Logout failed: ${error.message}`);
    },
  });
};