import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Badge } from './ui/badge';
import { 
  Star, 
  Zap, 
  Trophy, 
  Target, 
  Flame, 
  Crown, 
  Gem, 
  Sparkles,
  TrendingUp,
  Award,
  CheckCircle,
  Plus
} from 'lucide-react';

interface FeedbackEvent {
  id: string;
  type: 'xp_gain' | 'level_up' | 'streak' | 'achievement' | 'combo' | 'perfect_score';
  title: string;
  description: string;
  value?: number;
  icon: React.ElementType;
  color: string;
  timestamp: number;
}

interface FeedbackSystemProps {
  onFeedbackComplete?: () => void;
}

export function FeedbackSystem({ onFeedbackComplete }: FeedbackSystemProps) {
  const [feedbackQueue, setFeedbackQueue] = useState<FeedbackEvent[]>([]);
  const [currentFeedback, setCurrentFeedback] = useState<FeedbackEvent | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Expose trigger function globally
  useEffect(() => {
    const triggerFeedback = (event: Omit<FeedbackEvent, 'id' | 'timestamp'>) => {
      const newEvent: FeedbackEvent = {
        ...event,
        id: Date.now().toString(),
        timestamp: Date.now()
      };
      
      setFeedbackQueue(prev => [...prev, newEvent]);
    };

    // Add to window for global access
    (window as any).triggerFeedback = triggerFeedback;

    return () => {
      delete (window as any).triggerFeedback;
    };
  }, []);

  // Process feedback queue
  useEffect(() => {
    if (!currentFeedback && feedbackQueue.length > 0) {
      const nextFeedback = feedbackQueue[0];
      setCurrentFeedback(nextFeedback);
      setFeedbackQueue(prev => prev.slice(1));
      setIsVisible(true);

      // Auto-hide after 3 seconds
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => {
          setCurrentFeedback(null);
          onFeedbackComplete?.();
        }, 300);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [feedbackQueue, currentFeedback, onFeedbackComplete]);

  const getFeedbackAnimation = (type: string) => {
    switch (type) {
      case 'level_up':
        return {
          initial: { scale: 0, rotate: -180, y: 50 },
          animate: { scale: 1, rotate: 0, y: 0 },
          exit: { scale: 0, y: -50, opacity: 0 }
        };
      case 'achievement':
        return {
          initial: { scale: 0, x: 100 },
          animate: { scale: 1, x: 0 },
          exit: { scale: 0, x: -100, opacity: 0 }
        };
      case 'streak':
        return {
          initial: { scale: 0.5, y: 100, opacity: 0 },
          animate: { scale: 1, y: 0, opacity: 1 },
          exit: { scale: 0.5, y: -100, opacity: 0 }
        };
      default:
        return {
          initial: { scale: 0, opacity: 0 },
          animate: { scale: 1, opacity: 1 },
          exit: { scale: 0, opacity: 0 }
        };
    }
  };

  if (!currentFeedback) return null;

  const Icon = currentFeedback.icon;
  const animation = getFeedbackAnimation(currentFeedback.type);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
      <AnimatePresence>
        {isVisible && (
          <motion.div
            {...animation}
            transition={{ 
              type: "spring", 
              stiffness: 300, 
              damping: 25,
              duration: 0.6
            }}
            className={`
              relative bg-white rounded-2xl shadow-2xl border-2 p-6 mx-4
              ${currentFeedback.color} pointer-events-auto max-w-sm w-full
            `}
          >
            {/* Background Animation */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              <motion.div
                initial={{ scale: 0, opacity: 0.3 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
              />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center">
              {/* Icon with pulse animation */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 400 }}
                className="flex justify-center mb-4"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Icon className="w-8 h-8 text-white" />
                </div>
              </motion.div>

              {/* Title */}
              <motion.h3
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-xl font-bold text-gray-900 mb-2"
              >
                {currentFeedback.title}
              </motion.h3>

              {/* Description */}
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-gray-600 mb-4"
              >
                {currentFeedback.description}
              </motion.p>

              {/* Value */}
              {currentFeedback.value && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 300 }}
                  className="inline-flex items-center space-x-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full font-bold"
                >
                  <Plus className="w-4 h-4" />
                  <span>{currentFeedback.value}</span>
                </motion.div>
              )}

              {/* Sparkle Effects */}
              <SparkleEffect />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SparkleEffect() {
  const sparkles = Array.from({ length: 6 }, (_, i) => i);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {sparkles.map((i) => (
        <motion.div
          key={i}
          initial={{
            scale: 0,
            x: Math.random() * 200 - 100,
            y: Math.random() * 200 - 100,
            opacity: 1
          }}
          animate={{
            scale: [0, 1, 0],
            x: Math.random() * 400 - 200,
            y: Math.random() * 400 - 200,
            opacity: [1, 1, 0]
          }}
          transition={{
            duration: 2,
            delay: Math.random() * 0.5,
            ease: "easeOut"
          }}
          className="absolute"
          style={{
            left: '50%',
            top: '50%',
          }}
        >
          <Sparkles className="w-4 h-4 text-yellow-400" />
        </motion.div>
      ))}
    </div>
  );
}

// Utility functions for triggering feedback
export const feedbackTriggers = {
  xpGain: (amount: number) => {
    if ((window as any).triggerFeedback) {
      (window as any).triggerFeedback({
        type: 'xp_gain',
        title: 'Experience Gained!',
        description: `You earned ${amount} XP for your hard work!`,
        value: amount,
        icon: Star,
        color: 'border-blue-400'
      });
    }
  },

  levelUp: (newLevel: number) => {
    if ((window as any).triggerFeedback) {
      (window as any).triggerFeedback({
        type: 'level_up',
        title: 'Level Up!',
        description: `Congratulations! You reached level ${newLevel}!`,
        value: newLevel,
        icon: Crown,
        color: 'border-purple-400'
      });
    }
  },

  streakExtended: (days: number) => {
    if ((window as any).triggerFeedback) {
      (window as any).triggerFeedback({
        type: 'streak',
        title: 'Streak Extended!',
        description: `Amazing! You're on a ${days}-day coding streak!`,
        value: days,
        icon: Flame,
        color: 'border-orange-400'
      });
    }
  },

  achievementUnlocked: (achievement: string) => {
    if ((window as any).triggerFeedback) {
      (window as any).triggerFeedback({
        type: 'achievement',
        title: 'Achievement Unlocked!',
        description: `You earned the "${achievement}" badge!`,
        icon: Trophy,
        color: 'border-yellow-400'
      });
    }
  },

  perfectScore: () => {
    if ((window as any).triggerFeedback) {
      (window as any).triggerFeedback({
        type: 'perfect_score',
        title: 'Perfect Score!',
        description: 'Flawless execution! You solved it perfectly!',
        icon: Target,
        color: 'border-green-400'
      });
    }
  },

  comboStreak: (combo: number) => {
    if ((window as any).triggerFeedback) {
      (window as any).triggerFeedback({
        type: 'combo',
        title: 'Combo Streak!',
        description: `${combo} problems solved in a row! You're on fire!`,
        value: combo,
        icon: Zap,
        color: 'border-purple-400'
      });
    }
  }
};

// Hook for easy feedback integration
export function useFeedback() {
  return feedbackTriggers;
}