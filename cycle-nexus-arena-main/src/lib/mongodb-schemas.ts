// MongoDB Schema Definitions for Cycle Nexus Arena

export interface UserSchema {
  _id: string;
  username: string;
  email: string;
  avatar?: string;
  region: string;
  createdAt: Date;
  updatedAt: Date;
  stats: {
    totalLikes: number;
    buildsCount: number;
    challengesWon: number;
    speedBuilds: number;
    mountainBuilds: number;
    urbanBuilds: number;
    electricBuilds: number;
  };
  badges: string[]; // Array of badge IDs
}

export interface BadgeSchema {
  _id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  requirement: string; // 'likes', 'builds', 'speed_builds', etc.
  requiredValue: number;
  createdAt: Date;
}

export interface UserBadgeSchema {
  _id: string;
  userId: string;
  badgeId: string;
  earnedAt: Date;
  progress?: number; // Current progress towards earning the badge
}

export interface BuildSchema {
  _id: string;
  userId: string;
  title: string;
  description: string;
  imageUrl: string;
  likes: number;
  likedBy: string[]; // Array of user IDs who liked this build
  views: number;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
  category: 'speed' | 'mountain' | 'urban' | 'electric' | 'vintage' | 'custom';
  components: {
    frame: string;
    wheels: string;
    drivetrain: string;
    brakes: string;
    accessories?: string[];
  };
  isPublic: boolean;
  isFeatured: boolean;
}

export interface ChallengeSchema {
  _id: string;
  name: string;
  theme: string;
  rules: string;
  startDate: Date;
  endDate: Date;
  reward: {
    points: number;
    badgeId?: string;
    description: string;
  };
  status: 'upcoming' | 'active' | 'completed';
  participants: string[]; // Array of user IDs
  winner?: string; // User ID of the winner
  submissions: {
    userId: string;
    buildId: string;
    submittedAt: Date;
  }[];
}

// API Response Types
export interface BadgeProgressResponse {
  badge: BadgeSchema;
  earned: boolean;
  progress: number;
  maxProgress: number;
}

export interface LeaderboardResponse {
  rank: number;
  user: {
    _id: string;
    username: string;
    avatar?: string;
    region: string;
  };
  totalLikes: number;
  buildsCount: number;
  badges: number;
}

// Badge checking functions (would be implemented in backend)
export const badgeRequirements = {
  checkLikesBadges: (totalLikes: number) => {
    const badges = [];
    if (totalLikes >= 100) badges.push('popular-builder');
    if (totalLikes >= 500) badges.push('viral-creator');
    if (totalLikes >= 1000) badges.push('community-favorite');
    return badges;
  },
  
  checkBuildsBadges: (buildsCount: number) => {
    const badges = [];
    if (buildsCount >= 1) badges.push('first-build');
    if (buildsCount >= 10) badges.push('build-master');
    if (buildsCount >= 25) badges.push('prolific-creator');
    return badges;
  },
  
  checkSpecialtyBadges: (stats: UserSchema['stats']) => {
    const badges = [];
    if (stats.speedBuilds >= 5) badges.push('speed-specialist');
    if (stats.mountainBuilds >= 5) badges.push('mountain-explorer');
    return badges;
  }
};