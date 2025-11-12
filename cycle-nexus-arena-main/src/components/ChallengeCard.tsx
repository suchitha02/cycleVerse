import { motion } from 'framer-motion';
import { Calendar, Users, Trophy, Award } from 'lucide-react';
import { Challenge } from '@/data/contestsData';

interface ChallengeCardProps {
  challenge: Challenge;
  index: number;
}

const ChallengeCard = ({ challenge, index }: ChallengeCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-card/30 backdrop-blur-xl border border-border/50 rounded-xl p-6 hover:border-border transition-smooth"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold mb-2">
            {challenge.name}
          </h3>
          <p className="text-sm text-primary font-semibold">
            {challenge.theme}
          </p>
        </div>
        {challenge.status === 'upcoming' ? (
          <Trophy className="w-6 h-6 text-primary flex-shrink-0" />
        ) : (
          <Award className="w-6 h-6 text-muted-foreground flex-shrink-0" />
        )}
      </div>

      {/* Rules */}
      <p className="text-sm text-muted-foreground mb-4">
        {challenge.rules}
      </p>

      {/* Info Grid */}
      <div className="space-y-3">
        {challenge.deadline && (
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">
              Deadline: <span className="font-medium text-foreground">{challenge.deadline}</span>
            </span>
          </div>
        )}
        
        {challenge.winner && (
          <div className="flex items-center gap-2 text-sm">
            <Trophy className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">
              Winner: <span className="font-medium text-foreground">{challenge.winner}</span>
            </span>
          </div>
        )}

        {challenge.participants && (
          <div className="flex items-center gap-2 text-sm">
            <Users className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">
              {challenge.participants} participants
            </span>
          </div>
        )}

        {/* Reward */}
        <div className="mt-4 pt-4 border-t border-border/50">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold">
              {challenge.reward}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ChallengeCard;
