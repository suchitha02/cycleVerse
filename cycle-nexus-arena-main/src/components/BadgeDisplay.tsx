import { motion } from 'framer-motion';
import { Badge } from '@/lib/api';
import { Loader2 } from 'lucide-react';

interface BadgeDisplayProps {
  badges: (Badge & { earned?: boolean })[];
}

const rarityColors = {
  common: 'from-gray-400 to-gray-500',
  rare: 'from-blue-400 to-blue-500',
  epic: 'from-purple-400 to-purple-500',
  legendary: 'from-amber-400 to-amber-500',
};

const BadgeDisplay = ({ badges }: BadgeDisplayProps) => {
  const earnedBadges = badges.filter(badge => badge.earned);
  const unearnedBadges = badges.filter(badge => !badge.earned);

  return (
    <div className="bg-card/30 backdrop-blur-xl border border-border/50 rounded-xl p-6">
      <h3 className="text-xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
        Badges ({earnedBadges.length}/{badges.length})
      </h3>
      
      {/* All Badges Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {badges.map((badge, index) => (
          <motion.div
            key={badge._id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="relative group cursor-pointer"
          >
            <div className={`${
              badge.earned 
                ? `bg-gradient-to-br ${rarityColors[badge.rarity]}` 
                : 'bg-muted/20 border border-border/50 opacity-60'
            } rounded-lg p-3 aspect-square flex flex-col items-center justify-center text-center relative`}>
              {/* Badge Icon */}
              <div className={`text-2xl mb-1 ${!badge.earned ? 'grayscale' : ''}`}>
                {badge.icon}
              </div>
              <div className={`text-xs font-bold ${badge.earned ? 'text-white' : 'text-muted-foreground'}`}>
                {badge.name}
              </div>
              
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-black/90 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity z-10 whitespace-nowrap max-w-48">
                <div>{badge.description}</div>
                {!badge.earned && (
                  <div className="text-primary mt-1">
                    Requirement: {badge.requiredValue} {badge.requirement.replace('_', ' ')}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-6 text-center">
        <button className="text-sm text-primary hover:text-primary/80 transition-colors">
          View All Badges →
        </button>
      </div>
    </div>
  );
};

export default BadgeDisplay;