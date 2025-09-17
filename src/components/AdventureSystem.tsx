import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  Crown, 
  Sword, 
  Shield, 
  Star, 
  Zap, 
  Trophy, 
  Gem,
  Map,
  Scroll,
  Sparkles,
  Target,
  ChevronRight
} from 'lucide-react';

interface Quest {
  id: string;
  title: string;
  description: string;
  story: string;
  type: 'main' | 'side' | 'daily';
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'legendary';
  progress: number;
  maxProgress: number;
  rewards: {
    xp: number;
    coins: number;
    items?: string[];
  };
  language?: string;
  unlocked: boolean;
  completed: boolean;
}

interface AdventureState {
  currentChapter: number;
  storylineProgress: number;
  unlockedQuests: string[];
  completedQuests: string[];
  inventory: string[];
  achievements: string[];
}

interface AdventureSystemProps {
  userData: any;
  onQuestSelect: (questId: string) => void;
  onUpdateProgress: (points: number, language?: string) => void;
}

export function AdventureSystem({ userData, onQuestSelect, onUpdateProgress }: AdventureSystemProps) {
  const [adventureState, setAdventureState] = useState<AdventureState>({
    currentChapter: Math.floor(userData.level / 5) + 1,
    storylineProgress: (userData.level % 5) * 20,
    unlockedQuests: ['quest-1', 'quest-2', 'daily-1'],
    completedQuests: ['quest-1'],
    inventory: ['Coding Sword', 'Debug Shield', 'Algorithm Scroll'],
    achievements: ['First Steps', 'Problem Solver', 'Code Warrior']
  });

  const [selectedQuest, setSelectedQuest] = useState<Quest | null>(null);
  const [showRewardAnimation, setShowRewardAnimation] = useState(false);

  const chapters = [
    {
      id: 1,
      title: "The Digital Awakening",
      description: "Learn the ancient art of Python scripting in the mystical realm of syntax.",
      background: "from-blue-500 to-purple-600"
    },
    {
      id: 2,
      title: "The JavaScript Prophecy",
      description: "Master the dynamic powers of web manipulation and DOM control.",
      background: "from-yellow-500 to-orange-600"
    },
    {
      id: 3,
      title: "The Java Kingdom",
      description: "Command object-oriented legions in the structured empire of classes.",
      background: "from-red-500 to-pink-600"
    },
    {
      id: 4,
      title: "The C++ Battlegrounds",
      description: "Forge low-level weapons in the arena of memory management.",
      background: "from-green-500 to-teal-600"
    },
    {
      id: 5,
      title: "The React Sanctuary",
      description: "Build interactive temples in the component-based promised land.",
      background: "from-cyan-500 to-blue-600"
    }
  ];

  const quests: Quest[] = [
    {
      id: 'quest-1',
      title: 'The First Variable',
      description: 'Store your first magical value in the realm of Python',
      story: 'In the mystical land of Python, every adventure begins with storing knowledge. Create your first variable to unlock the path forward.',
      type: 'main',
      difficulty: 'beginner',
      progress: 100,
      maxProgress: 100,
      rewards: { xp: 50, coins: 10, items: ['Beginner Badge'] },
      language: 'python',
      unlocked: true,
      completed: true
    },
    {
      id: 'quest-2',
      title: 'Loop of Legends',
      description: 'Master the ancient art of iteration',
      story: 'The elders speak of a powerful technique that can repeat actions without tiring. Learn the ways of the for loop to become a true code warrior.',
      type: 'main',
      difficulty: 'beginner',
      progress: 60,
      maxProgress: 100,
      rewards: { xp: 75, coins: 15, items: ['Loop Master Ring'] },
      language: 'python',
      unlocked: true,
      completed: false
    },
    {
      id: 'quest-3',
      title: 'The Function Forge',
      description: 'Craft reusable spells of code',
      story: 'Deep in the mountains lies the Function Forge, where code wizards craft reusable spells. Master this art to wield incredible power.',
      type: 'main',
      difficulty: 'intermediate',
      progress: 0,
      maxProgress: 100,
      rewards: { xp: 100, coins: 25, items: ['Function Crystal', 'Reusability Gem'] },
      language: 'python',
      unlocked: userData.level >= 3,
      completed: false
    },
    {
      id: 'daily-1',
      title: 'Daily Coding Ritual',
      description: 'Complete your daily practice to maintain your coding power',
      story: 'The ancient covenant requires daily practice to keep your coding abilities sharp. Complete today\'s challenge to honor the tradition.',
      type: 'daily',
      difficulty: 'beginner',
      progress: 33,
      maxProgress: 100,
      rewards: { xp: 30, coins: 5 },
      unlocked: true,
      completed: false
    }
  ];

  const difficultyColors = {
    beginner: 'from-green-400 to-green-600',
    intermediate: 'from-yellow-400 to-yellow-600',
    advanced: 'from-orange-400 to-red-600',
    legendary: 'from-purple-400 to-pink-600'
  };

  const difficultyIcons = {
    beginner: Shield,
    intermediate: Sword,
    advanced: Crown,
    legendary: Gem
  };

  const handleQuestClick = (quest: Quest) => {
    setSelectedQuest(quest);
  };

  const handleStartQuest = (questId: string) => {
    onQuestSelect(questId);
    setSelectedQuest(null);
  };

  const currentChapter = chapters[adventureState.currentChapter - 1];

  return (
    <div className="space-y-6">
      {/* Adventure Header */}
      <div className={`relative overflow-hidden rounded-xl bg-gradient-to-r ${currentChapter.background} p-6 text-white`}>
        <div className="relative z-10">
          <div className="flex items-center space-x-2 mb-2">
            <Scroll className="w-6 h-6" />
            <span className="text-sm opacity-90">Chapter {adventureState.currentChapter}</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">{currentChapter.title}</h2>
          <p className="text-sm opacity-90 mb-4">{currentChapter.description}</p>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Chapter Progress</span>
              <span>{adventureState.storylineProgress}%</span>
            </div>
            <Progress value={adventureState.storylineProgress} className="h-2 bg-white/20" />
          </div>
        </div>
        
        <div className="absolute right-4 top-4 opacity-20">
          <Map className="w-20 h-20" />
        </div>
      </div>

      {/* Quest Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Main Quests */}
        <Card className="p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Crown className="w-5 h-5 text-yellow-500" />
            <h3 className="font-semibold">Main Quests</h3>
          </div>
          <div className="space-y-2">
            {quests.filter(q => q.type === 'main').map((quest) => (
              <QuestCard
                key={quest.id}
                quest={quest}
                onClick={() => handleQuestClick(quest)}
                onStart={() => handleStartQuest(quest.id)}
              />
            ))}
          </div>
        </Card>

        {/* Daily Quests */}
        <Card className="p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Target className="w-5 h-5 text-blue-500" />
            <h3 className="font-semibold">Daily Quests</h3>
          </div>
          <div className="space-y-2">
            {quests.filter(q => q.type === 'daily').map((quest) => (
              <QuestCard
                key={quest.id}
                quest={quest}
                onClick={() => handleQuestClick(quest)}
                onStart={() => handleStartQuest(quest.id)}
              />
            ))}
          </div>
        </Card>

        {/* Inventory & Achievements */}
        <Card className="p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Gem className="w-5 h-5 text-purple-500" />
            <h3 className="font-semibold">Inventory</h3>
          </div>
          <div className="space-y-2">
            {adventureState.inventory.map((item, index) => (
              <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
                <Sparkles className="w-4 h-4 text-purple-500" />
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quest Detail Modal */}
      <AnimatePresence>
        {selectedQuest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedQuest(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-xl p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <QuestDetailModal
                quest={selectedQuest}
                onClose={() => setSelectedQuest(null)}
                onStart={() => handleStartQuest(selectedQuest.id)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function QuestCard({ quest, onClick, onStart }: { quest: Quest; onClick: () => void; onStart: () => void; }) {
  const DifficultyIcon = {
    beginner: Shield,
    intermediate: Sword,
    advanced: Crown,
    legendary: Gem
  }[quest.difficulty];

  const difficultyColor = {
    beginner: 'text-green-500',
    intermediate: 'text-yellow-500',
    advanced: 'text-orange-500',
    legendary: 'text-purple-500'
  }[quest.difficulty];

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`p-3 rounded-lg border cursor-pointer transition-all ${
        quest.unlocked 
          ? quest.completed 
            ? 'bg-green-50 border-green-200' 
            : 'bg-white border-gray-200 hover:border-blue-300'
          : 'bg-gray-50 border-gray-200 opacity-50'
      }`}
      onClick={quest.unlocked ? onClick : undefined}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <DifficultyIcon className={`w-4 h-4 ${difficultyColor}`} />
          <span className="text-sm font-medium">{quest.title}</span>
        </div>
        {quest.completed && <Trophy className="w-4 h-4 text-yellow-500" />}
      </div>
      
      <p className="text-xs text-gray-600 mb-2">{quest.description}</p>
      
      {!quest.completed && quest.unlocked && (
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span>Progress</span>
            <span>{quest.progress}%</span>
          </div>
          <Progress value={quest.progress} className="h-1" />
        </div>
      )}
      
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center space-x-1 text-xs">
          <Star className="w-3 h-3 text-yellow-500" />
          <span>{quest.rewards.xp} XP</span>
          <Zap className="w-3 h-3 text-blue-500 ml-2" />
          <span>{quest.rewards.coins}</span>
        </div>
        {quest.unlocked && !quest.completed && (
          <ChevronRight className="w-4 h-4 text-gray-400" />
        )}
      </div>
    </motion.div>
  );
}

function QuestDetailModal({ quest, onClose, onStart }: { quest: Quest; onClose: () => void; onStart: () => void; }) {
  const DifficultyIcon = {
    beginner: Shield,
    intermediate: Sword,
    advanced: Crown,
    legendary: Gem
  }[quest.difficulty];

  return (
    <div>
      <div className="flex items-center space-x-2 mb-4">
        <DifficultyIcon className="w-6 h-6 text-blue-500" />
        <h2 className="text-xl font-bold">{quest.title}</h2>
      </div>
      
      <div className="space-y-4">
        <div>
          <h3 className="font-semibold mb-2">Quest Story</h3>
          <p className="text-sm text-gray-600 leading-relaxed">{quest.story}</p>
        </div>
        
        <div>
          <h3 className="font-semibold mb-2">Rewards</h3>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-500" />
              <span>{quest.rewards.xp} XP</span>
            </div>
            <div className="flex items-center space-x-1">
              <Zap className="w-4 h-4 text-blue-500" />
              <span>{quest.rewards.coins} Coins</span>
            </div>
          </div>
          {quest.rewards.items && quest.rewards.items.length > 0 && (
            <div className="mt-2">
              <p className="text-xs text-gray-600 mb-1">Items:</p>
              <div className="flex flex-wrap gap-1">
                {quest.rewards.items.map((item, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
        
        {!quest.completed && (
          <div>
            <h3 className="font-semibold mb-2">Progress</h3>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span>Completion</span>
                <span>{quest.progress}%</span>
              </div>
              <Progress value={quest.progress} className="h-2" />
            </div>
          </div>
        )}
      </div>
      
      <div className="flex space-x-2 mt-6">
        <Button variant="outline" onClick={onClose} className="flex-1">
          Close
        </Button>
        {!quest.completed && (
          <Button onClick={onStart} className="flex-1">
            {quest.progress > 0 ? 'Continue Quest' : 'Start Quest'}
          </Button>
        )}
      </div>
    </div>
  );
}