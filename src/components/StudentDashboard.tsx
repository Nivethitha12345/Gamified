import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Calculator, 
  Atom, 
  Zap, 
  FlaskConical, 
  Trophy, 
  Star, 
  Target,
  Play,
  BookOpen,
  Medal
} from 'lucide-react';

interface UserProgress {
  totalPoints: number;
  level: number;
  gamesCompleted: number;
  streak: number;
  achievements: string[];
  subjectProgress: {
    math: number;
    science: number;
    physics: number;
    chemistry: number;
  };
}

interface StudentDashboardProps {
  userProgress: UserProgress;
  onSelectGame: (gameType: string) => void;
  language: string;
  isOffline: boolean;
}

const gameCategories = [
  {
    id: 'math',
    title: 'Mathematics',
    icon: Calculator,
    color: 'from-blue-500 to-blue-600',
    games: [
      { id: 'algebra-quest', title: 'Algebra Quest', difficulty: 'Medium', points: 50 },
      { id: 'geometry-builder', title: 'Geometry Builder', difficulty: 'Easy', points: 30 },
      { id: 'fraction-frenzy', title: 'Fraction Frenzy', difficulty: 'Hard', points: 70 }
    ]
  },
  {
    id: 'science',
    title: 'General Science',
    icon: Atom,
    color: 'from-green-500 to-green-600',
    games: [
      { id: 'ecosystem-explorer', title: 'Ecosystem Explorer', difficulty: 'Easy', points: 40 },
      { id: 'human-body-adventure', title: 'Human Body Adventure', difficulty: 'Medium', points: 55 },
      { id: 'weather-wizard', title: 'Weather Wizard', difficulty: 'Medium', points: 50 }
    ]
  },
  {
    id: 'physics',
    title: 'Physics',
    icon: Zap,
    color: 'from-purple-500 to-purple-600',
    games: [
      { id: 'force-fighter', title: 'Force Fighter', difficulty: 'Hard', points: 80 },
      { id: 'wave-warrior', title: 'Wave Warrior', difficulty: 'Medium', points: 60 },
      { id: 'energy-engineer', title: 'Energy Engineer', difficulty: 'Hard', points: 75 }
    ]
  },
  {
    id: 'chemistry',
    title: 'Chemistry',
    icon: FlaskConical,
    color: 'from-red-500 to-red-600',
    games: [
      { id: 'element-explorer', title: 'Element Explorer', difficulty: 'Easy', points: 35 },
      { id: 'reaction-master', title: 'Reaction Master', difficulty: 'Hard', points: 85 },
      { id: 'molecular-builder', title: 'Molecular Builder', difficulty: 'Medium', points: 65 }
    ]
  }
];

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case 'Easy': return 'bg-green-100 text-green-800';
    case 'Medium': return 'bg-yellow-100 text-yellow-800';
    case 'Hard': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export function StudentDashboard({ userProgress, onSelectGame, language, isOffline }: StudentDashboardProps) {
  const nextLevelPoints = (userProgress.level * 200) - userProgress.totalPoints;
  const progressToNextLevel = ((userProgress.totalPoints % 200) / 200) * 100;

  return (
    <div className="space-y-8">
      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-indigo-100">Current Level</p>
                <p className="text-3xl font-bold">{userProgress.level}</p>
              </div>
              <Trophy className="w-8 h-8 text-indigo-200" />
            </div>
            <div className="mt-4">
              <Progress value={progressToNextLevel} className="bg-indigo-400" />
              <p className="text-sm text-indigo-100 mt-1">
                {nextLevelPoints} points to next level
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground">Total Points</p>
                <p className="text-2xl font-bold">{userProgress.totalPoints.toLocaleString()}</p>
              </div>
              <Star className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground">Games Completed</p>
                <p className="text-2xl font-bold">{userProgress.gamesCompleted}</p>
              </div>
              <Target className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground">Day Streak</p>
                <p className="text-2xl font-bold">{userProgress.streak}</p>
              </div>
              <Zap className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subject Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="w-5 h-5" />
            <span>Subject Progress</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(userProgress.subjectProgress).map(([subject, progress]) => {
              const category = gameCategories.find(cat => cat.id === subject);
              const Icon = category?.icon || BookOpen;
              return (
                <div key={subject} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Icon className="w-4 h-4" />
                      <span className="capitalize">{subject}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{progress}%</span>
                  </div>
                  <Progress value={progress} />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Medal className="w-5 h-5" />
            <span>Recent Achievements</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {userProgress.achievements.map((achievement, index) => (
              <Badge key={index} variant="secondary" className="flex items-center space-x-1">
                <Trophy className="w-3 h-3" />
                <span>{achievement}</span>
              </Badge>
            ))}
          </div>
          
          {/* Luna Helper Tip */}
          <div className="mt-4 p-3 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-lg">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">🌙</span>
              </div>
              <div>
                <p className="text-sm font-medium text-purple-800">Need help with your studies?</p>
                <p className="text-xs text-purple-600">Ask Luna, your AI learning companion! Look for the chat button in the bottom-right corner.</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Game Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {gameCategories.map((category) => {
          const Icon = category.icon;
          const subjectProgress = userProgress.subjectProgress[category.id as keyof typeof userProgress.subjectProgress];
          
          return (
            <Card key={category.id} className="overflow-hidden">
              <CardHeader className={`bg-gradient-to-r ${category.color} text-white`}>
                <CardTitle className="flex items-center space-x-2">
                  <Icon className="w-6 h-6" />
                  <span>{category.title}</span>
                  <Badge variant="secondary" className="ml-auto bg-white/20 text-white">
                    {subjectProgress}% Complete
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-3">
                  {category.games.map((game) => (
                    <div key={game.id} className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors">
                      <div className="flex-1">
                        <h4 className="font-medium">{game.title}</h4>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge 
                            variant="secondary" 
                            className={getDifficultyColor(game.difficulty)}
                          >
                            {game.difficulty}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            {game.points} points
                          </span>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => onSelectGame(game.id)}
                        disabled={isOffline && game.difficulty === 'Hard'}
                        className="ml-4"
                      >
                        <Play className="w-4 h-4 mr-1" />
                        Play
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}