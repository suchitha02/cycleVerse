import { useState, useEffect } from 'react';
import { Badge } from '@/data/contestsData';
import { ApiService, BadgeNotificationService } from '@/lib/api-service';
import { BadgeProgressResponse } from '@/lib/mongodb-schemas';

export const useBadges = () => {
  const [badges, setBadges] = useState<BadgeProgressResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load user's badge progress
  const loadBadges = async () => {
    try {
      setLoading(true);
      const badgeProgress = await ApiService.getUserBadgeProgress();
      setBadges(badgeProgress);
      setError(null);
    } catch (err) {
      setError('Failed to load badges');
      console.error('Error loading badges:', err);
    } finally {
      setLoading(false);
    }
  };

  // Check for newly earned badges
  const checkNewBadges = async (userId: string) => {
    try {
      const newBadges = await ApiService.checkBadgeEarning(userId);
      
      // Show notifications for new badges
      newBadges.forEach(badge => {
        BadgeNotificationService.addNotification(badge);
      });

      // Reload badges if new ones were earned
      if (newBadges.length > 0) {
        await loadBadges();
      }

      return newBadges;
    } catch (err) {
      console.error('Error checking new badges:', err);
      return [];
    }
  };

  // Get earned badges only
  const getEarnedBadges = (): Badge[] => {
    return badges
      .filter(badgeProgress => badgeProgress.earned)
      .map(badgeProgress => badgeProgress.badge);
  };

  // Get unearned badges only
  const getUnearnedBadges = (): BadgeProgressResponse[] => {
    return badges.filter(badgeProgress => !badgeProgress.earned);
  };

  // Get badge progress percentage
  const getBadgeProgress = (badgeId: string): number => {
    const badge = badges.find(b => b.badge.id === badgeId);
    if (!badge) return 0;
    return (badge.progress / badge.maxProgress) * 100;
  };

  // Check if user is close to earning a badge (within 80% of requirement)
  const getAlmostEarnedBadges = (): BadgeProgressResponse[] => {
    return badges.filter(badgeProgress => 
      !badgeProgress.earned && 
      (badgeProgress.progress / badgeProgress.maxProgress) >= 0.8
    );
  };

  useEffect(() => {
    loadBadges();
  }, []);

  return {
    badges,
    loading,
    error,
    loadBadges,
    checkNewBadges,
    getEarnedBadges,
    getUnearnedBadges,
    getBadgeProgress,
    getAlmostEarnedBadges,
    earnedCount: badges.filter(b => b.earned).length,
    totalCount: badges.length
  };
};

// Hook for managing build likes and badge checking
export const useBuildLikes = () => {
  const { checkNewBadges } = useBadges();

  const likeBuild = async (buildId: string, userId: string = 'current-user') => {
    try {
      // Like the build
      const result = await ApiService.likeBuild(buildId);
      
      // Check if this like earned any new badges
      await checkNewBadges(userId);
      
      return result;
    } catch (err) {
      console.error('Error liking build:', err);
      throw err;
    }
  };

  return {
    likeBuild
  };
};