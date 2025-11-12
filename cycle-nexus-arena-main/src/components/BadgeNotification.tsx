import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trophy } from 'lucide-react';
import { Badge } from '@/data/contestsData';

interface BadgeNotificationProps {
  badge: Badge;
  onClose: () => void;
}

const BadgeNotification = ({ badge, onClose }: BadgeNotificationProps) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300); // Wait for exit animation
    }, 5000); // Auto-close after 5 seconds

    return () => clearTimeout(timer);
  }, [onClose]);

  const rarityColors = {
    common: 'from-gray-400 to-gray-500',
    rare: 'from-blue-400 to-blue-500',
    epic: 'from-purple-400 to-purple-500',
    legendary: 'from-amber-400 to-amber-500',
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -100, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -100, scale: 0.9 }}
          className="fixed top-4 right-4 z-50 max-w-sm"
        >
          <div className="bg-card/95 backdrop-blur-xl border border-border/50 rounded-xl p-4 shadow-2xl">
            <div className="flex items-start gap-3">
              {/* Badge Icon */}
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${rarityColors[badge.rarity]} flex items-center justify-center flex-shrink-0`}>
                <span className="text-xl">{badge.icon}</span>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Trophy className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-primary">Badge Earned!</span>
                </div>
                <h4 className="font-bold text-foreground mb-1">{badge.name}</h4>
                <p className="text-sm text-muted-foreground">{badge.description}</p>
                
                {/* Rarity indicator */}
                <div className="mt-2">
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                    badge.rarity === 'legendary' ? 'bg-amber-500/20 text-amber-300' :
                    badge.rarity === 'epic' ? 'bg-purple-500/20 text-purple-300' :
                    badge.rarity === 'rare' ? 'bg-blue-500/20 text-blue-300' :
                    'bg-gray-500/20 text-gray-300'
                  }`}>
                    {badge.rarity.charAt(0).toUpperCase() + badge.rarity.slice(1)}
                  </span>
                </div>
              </div>

              {/* Close button */}
              <button
                onClick={() => setIsVisible(false)}
                className="flex-shrink-0 p-1 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Container for multiple badge notifications
interface BadgeNotificationContainerProps {
  badges: Badge[];
  onRemoveBadge: (badgeId: string) => void;
}

export const BadgeNotificationContainer = ({ badges, onRemoveBadge }: BadgeNotificationContainerProps) => {
  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {badges.map((badge, index) => (
        <motion.div
          key={badge.id}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <BadgeNotification
            badge={badge}
            onClose={() => onRemoveBadge(badge.id)}
          />
        </motion.div>
      ))}
    </div>
  );
};

export default BadgeNotification;