import { motion } from 'framer-motion';
import { Trophy, Medal, Award } from 'lucide-react';
import { LeaderboardEntry } from '@/lib/api';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
}

const Leaderboard = ({ entries }: LeaderboardProps) => {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-amber-500" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 3:
        return <Award className="w-5 h-5 text-amber-700" />;
      default:
        return <span className="text-sm font-semibold text-gray-500">#{rank}</span>;
    }
  };

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-yellow-500/30';
      case 2:
        return 'bg-gradient-to-r from-gray-500/10 to-slate-500/10 border-gray-500/30';
      case 3:
        return 'bg-gradient-to-r from-orange-500/10 to-amber-500/10 border-orange-500/30';
      default:
        return 'bg-card/20 border-border/30';
    }
  };

  return (
    <div className="bg-card/30 backdrop-blur-xl border border-border/50 rounded-xl p-6">
      <h3 className="text-xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Top Builders</h3>
      
      <div className="space-y-3">
        {entries.map((entry, index) => (
          <motion.div
            key={entry.rank}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`${getRankBg(entry.rank)} border rounded-lg p-4 backdrop-blur-sm`}
          >
            <div className="flex items-center gap-4">
              {/* Rank */}
              <div className="flex-shrink-0 w-10 flex items-center justify-center">
                {getRankIcon(entry.rank)}
              </div>

              {/* User Info */}
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">
                  {entry.user.username}
                </p>
                <p className="text-sm text-muted-foreground">
                  {entry.user.region}
                </p>
              </div>

              {/* Stats */}
              <div className="flex-shrink-0 text-right">
                <p className="text-lg font-bold text-primary">
                  {entry.stats.totalLikes.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">
                  {entry.stats.buildsCount} builds • {entry.stats.challengesWon} wins
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* View Full Leaderboard Button */}
      <button className="w-full mt-6 py-3 bg-gradient-primary font-semibold rounded-lg hover:opacity-90 transition-opacity shadow-glow">
        View Full Leaderboard
      </button>
    </div>
  );
};

export default Leaderboard;
