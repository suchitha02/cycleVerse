// Mock API Service for Cycle Nexus Arena
// In a real application, these would be actual API calls to your backend

import { Badge, UserBuild, LeaderboardEntry } from '@/data/contestsData';
import { BadgeProgressResponse, LeaderboardResponse } from './mongodb-schemas';

// Mock user data
const mockUser = {
  _id: 'current-user',
  username: 'CurrentUser',
  email: 'user@example.com',
  region: 'North America',
  stats: {
    totalLikes: 150,
    buildsCount: 3,
    challengesWon: 0,
    speedBuilds: 1,
    mountainBuilds: 1,
    urbanBuilds: 1,
    electricBuilds: 0,
  },
  badges: ['first-build', 'popular-builder']
};

export class ApiService {
  // Simulate API delay
  private static delay(ms: number = 500) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Get user's badge progress
  static async getUserBadgeProgress(): Promise<BadgeProgressResponse[]> {
    await this.delay();
    
    const allBadges: Badge[] = [
      {
        id: 'first-build',
        name: 'First Build',
        description: 'Upload your first bike build',
        icon: '🚲',
        rarity: 'common',
        requirement: 'builds',
        requiredValue: 1,
        earned: true,
      },
      {
        id: 'popular-builder',
        name: 'Popular Builder',
        description: 'Get 100 total likes across all builds',
        icon: '❤️',
        rarity: 'rare',
        requirement: 'likes',
        requiredValue: 100,
        earned: true,
      },
      {
        id: 'viral-creator',
        name: 'Viral Creator',
        description: 'Get 500 total likes across all builds',
        icon: '🔥',
        rarity: 'epic',
        requirement: 'likes',
        requiredValue: 500,
        earned: false,
      },
      {
        id: 'build-master',
        name: 'Build Master',
        description: 'Upload 10 different bike builds',
        icon: '🏆',
        rarity: 'epic',
        requirement: 'builds',
        requiredValue: 10,
        earned: false,
      },
    ];

    return allBadges.map(badge => ({
      badge,
      earned: mockUser.badges.includes(badge.id),
      progress: this.calculateProgress(badge, mockUser.stats),
      maxProgress: badge.requiredValue
    }));
  }

  // Calculate progress towards a badge
  private static calculateProgress(badge: Badge, stats: any): number {
    switch (badge.requirement) {
      case 'likes':
        return Math.min(stats.totalLikes, badge.requiredValue);
      case 'builds':
        return Math.min(stats.buildsCount, badge.requiredValue);
      case 'speed_builds':
        return Math.min(stats.speedBuilds, badge.requiredValue);
      case 'mountain_builds':
        return Math.min(stats.mountainBuilds, badge.requiredValue);
      default:
        return 0;
    }
  }

  // Like a build
  static async likeBuild(buildId: string): Promise<{ success: boolean; newLikeCount: number }> {
    await this.delay(200);
    
    // In real app, this would update the database
    // For now, just simulate the response
    return {
      success: true,
      newLikeCount: Math.floor(Math.random() * 100) + 200
    };
  }

  // Get leaderboard based on likes
  static async getLeaderboard(): Promise<LeaderboardResponse[]> {
    await this.delay();
    
    // Mock leaderboard data sorted by total likes
    const leaderboard: LeaderboardResponse[] = [
      {
        rank: 1,
        user: {
          _id: 'user1',
          username: 'VeloKnight',
          avatar: '🏆',
          region: 'North America'
        },
        totalLikes: 2450,
        buildsCount: 15,
        badges: 6
      },
      {
        rank: 2,
        user: {
          _id: 'user2',
          username: 'BikeBuilder2077',
          avatar: '🚴',
          region: 'Europe'
        },
        totalLikes: 2230,
        buildsCount: 12,
        badges: 5
      },
      {
        rank: 3,
        user: {
          _id: 'user3',
          username: 'CycleInnovator',
          avatar: '⚡',
          region: 'Asia'
        },
        totalLikes: 1890,
        buildsCount: 18,
        badges: 4
      },
      {
        rank: 4,
        user: {
          _id: 'user4',
          username: 'ArtisticRider',
          avatar: '🎨',
          region: 'North America'
        },
        totalLikes: 1560,
        buildsCount: 8,
        badges: 3
      },
      {
        rank: 5,
        user: {
          _id: 'user5',
          username: 'SpeedChaser',
          avatar: '🏃',
          region: 'Europe'
        },
        totalLikes: 1420,
        buildsCount: 10,
        badges: 4
      }
    ];

    return leaderboard;
  }

  // Check for newly earned badges
  static async checkBadgeEarning(userId: string): Promise<Badge[]> {
    await this.delay(300);
    
    // Mock badge checking logic
    const newBadges: Badge[] = [];
    
    // Check if user just earned a new badge based on their stats
    if (mockUser.stats.totalLikes >= 500 && !mockUser.badges.includes('viral-creator')) {
      newBadges.push({
        id: 'viral-creator',
        name: 'Viral Creator',
        description: 'Get 500 total likes across all builds',
        icon: '🔥',
        rarity: 'epic',
        requirement: 'likes',
        requiredValue: 500,
        earned: true,
      });
    }

    return newBadges;
  }

  // Upload a new build
  static async uploadBuild(buildData: Partial<UserBuild>): Promise<{ success: boolean; buildId: string }> {
    await this.delay(1000);
    
    // Mock successful upload
    return {
      success: true,
      buildId: `build-${Date.now()}`
    };
  }

  // Get user's builds
  static async getUserBuilds(userId: string): Promise<UserBuild[]> {
    await this.delay();
    
    // Return mock builds for the user
    return [
      {
        id: '1',
        userId: userId,
        username: 'CurrentUser',
        title: 'My Speed Machine',
        description: 'Custom built for maximum speed',
        imageUrl: '/api/placeholder/400/300',
        likes: 89,
        likedBy: ['user1', 'user2'],
        createdAt: '2024-10-20',
        tags: ['speed', 'custom'],
        components: {
          frame: 'Carbon Speed Frame',
          wheels: 'Aero Wheels',
          drivetrain: 'Shimano Ultegra',
          brakes: 'Disc Brakes'
        }
      }
    ];
  }
}

// Badge notification system
export class BadgeNotificationService {
  private static notifications: Badge[] = [];

  static addNotification(badge: Badge) {
    this.notifications.push(badge);
    this.showNotification(badge);
  }

  static showNotification(badge: Badge) {
    // In a real app, this would show a toast notification
    console.log(`🎉 Badge Earned: ${badge.name} - ${badge.description}`);
    
    // You could integrate with a toast library here
    // toast.success(`Badge Earned: ${badge.name}`, {
    //   description: badge.description,
    //   icon: badge.icon
    // });
  }

  static getNotifications(): Badge[] {
    return this.notifications;
  }

  static clearNotifications() {
    this.notifications = [];
  }
}