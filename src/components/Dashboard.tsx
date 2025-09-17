import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { AdventureProgress } from './AdventureProgress';
import { 
  Code, 
  Trophy, 
  Target, 
  Flame, 
  BookOpen, 
  Calendar,
  Clock,
  Zap,
  Star,
  TrendingUp,
  Play,
  Award,
  CheckCircle,
  Map
} from 'lucide-react';

interface UserData {
  name: string;
  level: number;
  totalPoints: number;
  currentStreak: number;
  longestStreak: number;
  problemsSolved: number;
  challengesCompleted: number;
  badges: string[];
  languages: {
    [key: string]: {
      level: number;
      progress: number;
      problemsSolved: number;
    };
  };
  dailyGoal: number;
  weeklyGoal: number;
  monthlyGoal: number;
}

interface DashboardProps {
  userData: UserData;
  onNavigate: (view: string) => void;
  onSelectLanguage: (language: string) => void;
  onUpdateProgress: (points: number, language?: string) => void;
}

const dailyChallenges = [
  {
    id: 'daily-1',
    title: 'Array Manipulation',
    difficulty: 'Easy',
    points: 50,
    timeEstimate: '15 min',
    language: 'python',
    completed: false
  },
  {
    id: 'daily-2',
    title: 'String Processing',
    difficulty: 'Medium',
    points: 100,
    timeEstimate: '25 min',
    language: 'javascript',
    completed: true
  },
  {
    id: 'daily-3',
    title: 'Binary Tree Traversal',
    difficulty: 'Hard',
    points: 150,
    timeEstimate: '35 min',
    language: 'java',
    completed: false
  }
];

const weeklyStats = [
  { day: 'Mon', problems: 4, goal: 3 },
  { day: 'Tue', problems: 3, goal: 3 },
  { day: 'Wed', problems: 5, goal: 3 },
  { day: 'Thu', problems: 2, goal: 3 },
  { day: 'Fri', problems: 6, goal: 3 },
  { day: 'Sat', problems: 1, goal: 3 },
  { day: 'Sun', problems: 0, goal: 3 }
];

const getLanguageColor = (language: string) => {
  const colors: { [key: string]: string } = {
    python: 'from-blue-500 to-blue-600',
    javascript: 'from-yellow-500 to-yellow-600',
    java: 'from-red-500 to-red-600',
    cpp: 'from-purple-500 to-purple-600',
    react: 'from-cyan-500 to-cyan-600'
  };
  return colors[language] || 'from-gray-500 to-gray-600';
};

const getLanguageIcon = (language: string) => {
  switch (language) {
    case 'python': return '🐍';
    case 'javascript': return '⚡';
    case 'java': return '☕';
    case 'cpp': return '⚙️';
    case 'react': return '⚛️';
    default: return '💻';
  }
};

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case 'Easy': return 'bg-green-100 text-green-800';
    case 'Medium': return 'bg-yellow-100 text-yellow-800';
    case 'Hard': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export function Dashboard({ userData, onNavigate, onSelectLanguage, onUpdateProgress }: DashboardProps) {
  const todayProblems = weeklyStats[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1].problems;
  const dailyProgress = (todayProblems / userData.dailyGoal) * 100;
  const weeklyProgress = (weeklyStats.reduce((sum, day) => sum + day.problems, 0) / userData.weeklyGoal) * 100;

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 rounded-2xl p-8 text-white">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between space-y-4 md:space-y-0">
          <div>
            <h2 className="text-3xl font-bold mb-2">Welcome back, {userData.name.split(' ')[0]}! 👋</h2>
            <p className="text-blue-100 text-lg">Ready for your next coding adventure?</p>
            <div className="flex items-center space-x-4 mt-4">
              <div className="flex items-center space-x-1">
                <Flame className="w-5 h-5 text-orange-300" />
                <span className="font-medium">{userData.currentStreak} day streak</span>
              </div>
              <div className="flex items-center space-x-1">
                <Trophy className="w-5 h-5 text-yellow-300" />
                <span className="font-medium">Level {userData.level}</span>
              </div>
            </div>
            <Button 
              variant="secondary" 
              size="sm" 
              className="mt-4 bg-white/20 hover:bg-white/30 border-white/30"
              onClick={() => onNavigate('adventure')}
            >
              <Map className="w-4 h-4 mr-2" />
              View Adventure Map
            </Button>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold">{userData.totalPoints.toLocaleString()}</div>
            <div className="text-blue-200">Total XP</div>
          </div>
        </div>
      </div>

      {/* Adventure Progress */}
      <AdventureProgress userData={userData} />

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Daily Progress</p>
                <p className="text-2xl font-bold">{todayProblems}/{userData.dailyGoal}</p>
              </div>
              <Target className="w-8 h-8 text-green-500" />
            </div>
            <Progress value={dailyProgress} className="mt-3" />
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Problems Solved</p>
                <p className="text-2xl font-bold">{userData.problemsSolved}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-blue-500" />
            </div>
            <div className="flex items-center mt-3 text-sm text-green-600">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span>+12 this week</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Current Streak</p>
                <p className="text-2xl font-bold">{userData.currentStreak}</p>
              </div>
              <Flame className="w-8 h-8 text-orange-500" />
            </div>
            <div className="text-sm text-muted-foreground mt-3">
              Best: {userData.longestStreak} days
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Challenges Won</p>
                <p className="text-2xl font-bold">{userData.challengesCompleted}</p>
              </div>
              <Award className="w-8 h-8 text-purple-500" />
            </div>
            <div className="text-sm text-muted-foreground mt-3">
              Rank: Top 15%
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Daily Challenges */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="w-5 h-5" />
            <span>Today's Challenges</span>
            <Badge variant="secondary" className="ml-auto">
              {dailyChallenges.filter(c => c.completed).length}/{dailyChallenges.length} Complete
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {dailyChallenges.map((challenge) => (
              <div
                key={challenge.id}
                className={`p-4 rounded-lg border transition-all hover:shadow-md ${
                  challenge.completed ? 'bg-green-50 border-green-200' : 'bg-white border-border hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{getLanguageIcon(challenge.language)}</div>
                    <div>
                      <h4 className="font-medium">{challenge.title}</h4>
                      <div className="flex items-center space-x-3 mt-1">
                        <Badge variant="secondary" className={getDifficultyColor(challenge.difficulty)}>
                          {challenge.difficulty}
                        </Badge>
                        <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                          <Star className="w-3 h-3" />
                          <span>{challenge.points} pts</span>
                        </div>
                        <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span>{challenge.timeEstimate}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {challenge.completed ? (
                      <Badge variant="default" className="bg-green-500">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Completed
                      </Badge>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => {
                          onSelectLanguage(challenge.language);
                          onNavigate('playground');
                        }}
                      >
                        <Play className="w-4 h-4 mr-1" />
                        Start
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Weekly Activity & Languages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Activity */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5" />
              <span>Weekly Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span>Weekly Progress</span>
                <span>{Math.round(weeklyProgress)}% of goal</span>
              </div>
              <Progress value={weeklyProgress} />
              
              <div className="grid grid-cols-7 gap-2 mt-6">
                {weeklyStats.map((day, index) => (
                  <div key={day.day} className="text-center">
                    <div className="text-xs text-muted-foreground mb-1">{day.day}</div>
                    <div
                      className={`h-12 rounded flex items-end justify-center text-xs font-medium ${
                        day.problems >= day.goal
                          ? 'bg-green-500 text-white'
                          : day.problems > 0
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      {day.problems > 0 && <span className="mb-1">{day.problems}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Programming Languages */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Code className="w-5 h-5" />
              <span>Your Languages</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(userData.languages).map(([language, data]) => (
                <div key={language} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{getLanguageIcon(language)}</span>
                      <span className="font-medium capitalize">{language}</span>
                      <Badge variant="secondary" className="text-xs">
                        Level {data.level}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {data.problemsSolved} solved
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Progress value={data.progress} className="flex-1" />
                    <span className="text-sm text-muted-foreground w-12">
                      {data.progress}%
                    </span>
                  </div>
                </div>
              ))}
              
              <Button
                variant="outline"
                className="w-full mt-4"
                onClick={() => onNavigate('explore')}
              >
                <BookOpen className="w-4 h-4 mr-2" />
                Explore More Languages
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Achievements */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Award className="w-5 h-5" />
            <span>Recent Achievements</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {userData.badges.map((badge, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 p-3 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg"
              >
                <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-sm">{badge}</p>
                  <p className="text-xs text-muted-foreground">Earned recently</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Button
          size="lg"
          className="h-20 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
          onClick={() => onNavigate('playground')}
        >
          <div className="text-center">
            <Play className="w-6 h-6 mx-auto mb-1" />
            <div>Start Coding</div>
          </div>
        </Button>
        
        <Button
          variant="outline"
          size="lg"
          className="h-20"
          onClick={() => onNavigate('challenges')}
        >
          <div className="text-center">
            <Target className="w-6 h-6 mx-auto mb-1" />
            <div>Browse Challenges</div>
          </div>
        </Button>
        
        <Button
          variant="outline"
          size="lg"
          className="h-20"
          onClick={() => onNavigate('leaderboard')}
        >
          <div className="text-center">
            <Trophy className="w-6 h-6 mx-auto mb-1" />
            <div>View Leaderboard</div>
          </div>
        </Button>
      </div>
    </div>
  );
}