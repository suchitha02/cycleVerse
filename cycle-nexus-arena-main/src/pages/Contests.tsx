import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Image, Loader2, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ChallengeSlider from '@/components/ChallengeSlider';
import BadgeDisplay from '@/components/BadgeDisplay';
import Leaderboard from '@/components/Leaderboard';
import AuthModal from '@/components/AuthModal';
import { useChallenges, useBadges, useLeaderboard } from '@/hooks/useApi';
import { useAuth } from '@/contexts/AuthContext';

const Contests = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  const { user, isAuthenticated, logout } = useAuth();
  const { data: challengesData, isLoading: challengesLoading } = useChallenges({ limit: 20 });
  const { data: badgesData, isLoading: badgesLoading } = useBadges();
  const { data: leaderboardData, isLoading: leaderboardLoading } = useLeaderboard({ limit: 10 });

  const challenges = challengesData?.challenges || [];
  const badges = badgesData?.badges || [];
  const leaderboard = leaderboardData?.leaderboard || [];

  // Transform API data to match component expectations
  const transformedChallenges = challenges.map(challenge => ({
    id: challenge._id,
    name: challenge.name,
    theme: challenge.theme,
    rules: challenge.rules,
    deadline: new Date(challenge.endDate).toLocaleDateString(),
    reward: challenge.rewards.first.description,
    status: challenge.status === 'completed' ? 'past' as const : 'upcoming' as const,
    participants: challenge.participants.length,
  }));

  const transformedBadges = badges.map(badge => ({
    id: badge._id,
    name: badge.name,
    description: badge.description,
    icon: badge.icon,
    rarity: badge.rarity,
    requirement: badge.requirement,
    requiredValue: badge.requiredValue,
    earned: false, // This would need user context to determine
  }));

  if (challengesLoading || badgesLoading || leaderboardLoading) {
    return (
      <div className="min-h-screen bg-gradient-mesh flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading arena data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-mesh">
      <header className="border-b border-border/50 backdrop-blur-xl bg-background/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Cycle Nexus Arena</h1>
              <p className="text-sm text-muted-foreground">Competition Hub</p>
            </div>
            <div className="flex gap-2">
              <Link to="/builds">
                <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0">
                  <Image className="mr-2 h-4 w-4" />
                  View Builds
                </Button>
              </Link>
              {isAuthenticated ? (
                <>
                  <Button className="bg-secondary hover:bg-secondary/80 transition-colors">
                    My Stats
                  </Button>
                  <Button className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Join Challenge
                  </Button>
                  <Button 
                    variant="outline" 
                    className="bg-card/30 backdrop-blur-xl border-border/50"
                  >
                    <User className="mr-2 h-4 w-4" />
                    {user?.username}
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={logout}
                    className="bg-card/30 backdrop-blur-xl border-border/50"
                  >
                    <LogOut className="h-4 w-4" />
                  </Button>
                </>
              ) : (
                <Button 
                  onClick={() => setShowAuthModal(true)}
                  className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow"
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <div className="w-16 h-16 rounded-lg bg-primary/10 mx-auto mb-6 flex items-center justify-center text-2xl">
            🏆
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Cycle Build Challenges & Competitions
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Showcase your creativity, compete with builders worldwide, and win exclusive rewards
          </p>
        </motion.div>

        {/* Combined Challenges Slider */}
        <div className="mb-12">
          <ChallengeSlider
            challenges={transformedChallenges}
            title="Challenges & Competitions"
            autoScroll={true}
          />
        </div>

        {/* Gamification Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Badges */}
          <BadgeDisplay badges={transformedBadges} />

          {/* Leaderboard */}
          <Leaderboard entries={leaderboard} />
        </motion.div>
      </main>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </div>
  );
};

export default Contests;
