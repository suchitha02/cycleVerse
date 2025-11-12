const API_BASE_URL = 'http://localhost:5001/api';

// Types matching the backend models
export interface User {
  id: string;
  username: string;
  email: string;
  region: string;
  avatar: string;
  bio?: string;
  stats: {
    totalLikes: number;
    buildsCount: number;
    challengesWon: number;
    challengesParticipated: number;
  };
  badges: Array<{
    badgeId: string;
    earnedAt: string;
  }>;
  badgeCount: number;
}

export interface Build {
  _id: string;
  title: string;
  description: string;
  userId: string;
  imageUrl: string;
  category: string;
  tags: string[];
  components: {
    frame: {
      name: string;
      brand: string;
      material: string;
      color: string;
    };
    wheels: {
      name: string;
      brand: string;
      size: string;
      type: string;
    };
    drivetrain: {
      name: string;
      brand: string;
      speeds: number;
      type: string;
    };
    brakes: {
      name: string;
      brand: string;
      type: string;
    };
  };
  specifications: {
    weight: number;
    price: number;
    difficulty: string;
  };
  likes: number;
  views: number;
  likedBy: Array<{ userId: string; likedAt: string }>;
  createdAt: string;
  updatedAt: string;
}

export interface Badge {
  _id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  requirement: string;
  requiredValue: number;
  category: string;
}

export interface Challenge {
  _id: string;
  name: string;
  theme: string;
  description: string;
  rules: string;
  startDate: string;
  endDate: string;
  registrationDeadline: string;
  status: 'upcoming' | 'registration-open' | 'active' | 'completed';
  category: string;
  difficulty: string;
  maxParticipants: number;
  participants: Array<{
    userId: string;
    status: string;
    registeredAt: string;
  }>;
  rewards: {
    first: { points: number; description: string };
    second: { points: number; description: string };
    third: { points: number; description: string };
    participation: { points: number; description: string };
  };
  createdBy: string;
  isFeatured?: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  user: {
    id: string;
    username: string;
    avatar: string;
    region: string;
  };
  stats: {
    totalLikes: number;
    buildsCount: number;
    challengesWon: number;
  };
}

// API Response wrapper
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}

// Auth token management
let authToken: string | null = localStorage.getItem('authToken');

export const setAuthToken = (token: string | null) => {
  authToken = token;
  if (token) {
    localStorage.setItem('authToken', token);
  } else {
    localStorage.removeItem('authToken');
  }
};

// API request helper
const apiRequest = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `HTTP ${response.status}`);
  }

  const data: ApiResponse<T> = await response.json();
  return data.data;
};

// API functions

// Health check
export const checkHealth = () => apiRequest<any>('/health');

// Authentication
export const register = (userData: {
  username: string;
  email: string;
  password: string;
  region: string;
}) => apiRequest<{ token: string; user: User }>('/auth/register', {
  method: 'POST',
  body: JSON.stringify(userData),
});

export const login = (credentials: { email: string; password: string }) =>
  apiRequest<{ token: string; user: User }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });

export const getCurrentUser = () => apiRequest<{ user: User }>('/auth/me');

export const logout = () => apiRequest<any>('/auth/logout', { method: 'POST' });

// Builds
export const getBuilds = (params?: {
  page?: number;
  limit?: number;
  category?: string;
  sort?: string;
  search?: string;
}) => {
  const searchParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.append(key, value.toString());
      }
    });
  }
  
  return apiRequest<{
    builds: Build[];
    pagination: {
      current: number;
      pages: number;
      total: number;
      hasNext: boolean;
      hasPrev: boolean;
    };
  }>(`/builds?${searchParams.toString()}`);
};

export const getBuild = (id: string) => apiRequest<{ build: Build }>(`/builds/${id}`);

export const createBuild = (buildData: any) =>
  apiRequest<{ build: Build }>('/builds', {
    method: 'POST',
    body: JSON.stringify(buildData),
  });

export const updateBuild = (id: string, buildData: any) =>
  apiRequest<{ build: Build }>(`/builds/${id}`, {
    method: 'PUT',
    body: JSON.stringify(buildData),
  });

export const deleteBuild = (id: string) =>
  apiRequest<any>(`/builds/${id}`, { method: 'DELETE' });

export const likeBuild = (id: string) =>
  apiRequest<{ liked: boolean; likes: number }>(`/builds/${id}/like`, {
    method: 'POST',
  });

// Badges
export const getBadges = () => apiRequest<{ badges: Badge[] }>('/badges');

export const getUserBadges = (userId: string) =>
  apiRequest<{ badges: Badge[]; progress: any }>(`/badges/user/${userId}`);

// Challenges
export const getChallenges = (params?: {
  status?: string;
  category?: string;
  page?: number;
  limit?: number;
}) => {
  const searchParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.append(key, value.toString());
      }
    });
  }
  
  return apiRequest<{
    challenges: Challenge[];
    pagination: {
      current: number;
      pages: number;
      total: number;
      hasNext: boolean;
      hasPrev: boolean;
    };
  }>(`/challenges?${searchParams.toString()}`);
};

export const getActiveChallenges = () =>
  apiRequest<{ challenges: Challenge[] }>('/challenges/active');

export const getUpcomingChallenges = () =>
  apiRequest<{ challenges: Challenge[] }>('/challenges/upcoming');

export const registerForChallenge = (challengeId: string) =>
  apiRequest<any>(`/challenges/${challengeId}/register`, { method: 'POST' });

export const submitToChallenge = (challengeId: string, buildId: string) =>
  apiRequest<any>(`/challenges/${challengeId}/submit`, {
    method: 'POST',
    body: JSON.stringify({ buildId }),
  });

// Leaderboard
export const getLeaderboard = (params?: {
  region?: string;
  limit?: number;
  timeframe?: string;
}) => {
  const searchParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.append(key, value.toString());
      }
    });
  }
  
  return apiRequest<{ leaderboard: LeaderboardEntry[] }>(`/leaderboard?${searchParams.toString()}`);
};

// Users
export const getUserProfile = (userId: string) =>
  apiRequest<{ user: User; recentBuilds: Build[]; buildCount: number }>(`/users/profile/${userId}`);

export const updateUserProfile = (profileData: {
  bio?: string;
  avatar?: string;
  preferences?: any;
}) =>
  apiRequest<{ user: User }>('/users/profile', {
    method: 'PUT',
    body: JSON.stringify(profileData),
  });

export const getUserBuilds = (userId: string, params?: {
  page?: number;
  limit?: number;
  category?: string;
  sort?: string;
}) => {
  const searchParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.append(key, value.toString());
      }
    });
  }
  
  return apiRequest<{
    builds: Build[];
    user: { id: string; username: string; avatar: string };
    pagination: any;
  }>(`/users/builds/${userId}?${searchParams.toString()}`);
};