import React from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { 
  Crown, 
  Star, 
  Zap, 
  Trophy, 
  Target, 
  Flame,
  Gem,
  Shield,
  Sword,
  Map,
  Scroll,
  TrendingUp
} from 'lucide-react';

interface AdventureProgressProps {
  userData: any;
  className?: string;
}

export function AdventureProgress({ userData, className = '' }: AdventureProgressProps) {
  const currentLevel = userData.level;
  const nextLevelXP = currentLevel * 200;
  const currentXP = userData.totalPoints % 200;
  const progressToNextLevel = (currentXP / 200) * 100;

  const getTitle = (level: number) => {
    if (level < 5) return 'Code Apprentice';
    if (level < 10) return 'Digital Warrior';
    if (level < 15) return 'Algorithm Knight';
    if (level < 20) return 'Code Master';
    if (level < 25) return 'Programming Sage';
    return 'Code Legend';
  };

  const getTitleIcon = (level: number) => {
    if (level < 5) return Shield;
    if (level < 10) return Sword;
    if (level < 15) return Crown;
    if (level < 20) return Trophy;
    if (level < 25) return Star;
    return Gem;
  };

  const getChapter = (level: number) => {
    return Math.floor(level / 5) + 1;
  };

  const getCurrentQuest = (userData: any) => {
    const chapter = getChapter(userData.level);
    const quests = [
      'The Digital Awakening - Master Python fundamentals',
      'The JavaScript Prophecy - Conquer web development',
      'The Java Kingdom - Rule object-oriented programming',
      'The C++ Battlegrounds - Command system programming',
      'The React Sanctuary - Build modern applications'
    ];
    return quests[Math.min(chapter - 1, quests.length - 1)];
  };

  const TitleIcon = getTitleIcon(currentLevel);
  const title = getTitle(currentLevel);
  const chapter = getChapter(currentLevel);
  const currentQuest = getCurrentQuest(userData);

  const achievements = [
    { id: 'first_steps', name: 'First Steps', unlocked: userData.problemsSolved >= 1 },
    { id: 'problem_solver', name: 'Problem Solver', unlocked: userData.problemsSolved >= 10 },
    { id: 'streak_master', name: 'Streak Master', unlocked: userData.longestStreak >= 7 },
    { id: 'language_explorer', name: 'Language Explorer', unlocked: Object.keys(userData.languages).length >= 3 },
    { id: 'challenge_champion', name: 'Challenge Champion', unlocked: userData.challengesCompleted >= 5 },
    { id: 'perfectionist', name: 'Perfectionist', unlocked: userData.level >= 10 },
  ];

  const recentMilestones = [
    { event: 'Completed "Loop Masters"', xp: 75, time: '2 hours ago' },
    { event: 'Achieved 7-day streak', xp: 100, time: '1 day ago' },
    { event: 'Solved Algorithm Challenge', xp: 150, time: '2 days ago' },
  ];

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Main Adventure Card */}
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-100 border-blue-200">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <TitleIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">{title}</h3>
              <p className="text-sm text-gray-600">Chapter {chapter} Explorer</p>
            </div>
          </div>
          <Badge variant="secondary" className="bg-blue-100 text-blue-700">
            Level {currentLevel}
          </Badge>
        </div>

        {/* Level Progress */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Progress to Level {currentLevel + 1}</span>
            <span className="font-medium">{currentXP}/{nextLevelXP} XP</span>
          </div>
          <Progress value={progressToNextLevel} className="h-3" />
        </div>

        {/* Current Quest */}
        <div className="bg-white/50 rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-2">
            <Scroll className="w-4 h-4 text-indigo-600" />
            <span className="text-sm font-medium text-gray-900">Current Quest</span>
          </div>
          <p className="text-sm text-gray-700">{currentQuest}</p>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          icon={Target}
          label="Problems Solved"
          value={userData.problemsSolved}
          color="text-green-600"
          bgColor="bg-green-50"
        />
        <StatCard
          icon={Flame}
          label="Current Streak"
          value={`${userData.currentStreak} days`}
          color="text-orange-600"
          bgColor="bg-orange-50"
        />
        <StatCard
          icon={Trophy}
          label="Challenges Won"
          value={userData.challengesCompleted}
          color="text-yellow-600"
          bgColor="bg-yellow-50"
        />
        <StatCard
          icon={Star}
          label="Total XP"
          value={userData.totalPoints.toLocaleString()}
          color="text-purple-600"
          bgColor="bg-purple-50"
        />
      </div>

      {/* Achievements */}
      <Card className="p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Trophy className="w-5 h-5 text-yellow-600" />
          <h3 className="font-semibold">Recent Achievements</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {achievements.map((achievement) => (
            <motion.div
              key={achievement.id}
              whileHover={{ scale: 1.05 }}
              className={`p-3 rounded-lg border text-center transition-all ${
                achievement.unlocked
                  ? 'bg-yellow-50 border-yellow-200 text-yellow-800'
                  : 'bg-gray-50 border-gray-200 text-gray-500'
              }`}
            >
              <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">
                <Trophy className="w-4 h-4 text-white" />
              </div>
              <p className="text-xs font-medium">{achievement.name}</p>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6">
        <div className="flex items-center space-x-2 mb-4">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold">Recent Milestones</h3>
        </div>
        <div className="space-y-3">
          {recentMilestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div>
                <p className="text-sm font-medium text-gray-900">{milestone.event}</p>
                <p className="text-xs text-gray-500">{milestone.time}</p>
              </div>
              <div className="flex items-center space-x-1 text-blue-600">
                <Star className="w-4 h-4" />
                <span className="text-sm font-medium">+{milestone.xp}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function StatCard({ 
  icon: Icon, 
  label, 
  value, 
  color, 
  bgColor 
}: { 
  icon: React.ElementType; 
  label: string; 
  value: string | number; 
  color: string; 
  bgColor: string; 
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`${bgColor} rounded-lg p-4 text-center`}
    >
      <Icon className={`w-6 h-6 ${color} mx-auto mb-2`} />
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-xs text-gray-600">{label}</p>
    </motion.div>
  );
}