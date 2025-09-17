import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { 
  Target, 
  Calendar, 
  Clock, 
  Trophy, 
  Star,
  Flame,
  Users,
  Play,
  CheckCircle,
  Lock,
  Gift,
  Crown,
  Zap,
  Award
} from 'lucide-react';

interface UserData {
  currentStreak: number;
  challengesCompleted: number;
  level: number;
}

interface ChallengesProps {
  userData: UserData;
  onUpdateProgress: (points: number, language?: string) => void;
  onNavigateToPlayground: () => void;
}

const dailyChallenges = [
  {
    id: 'daily-1',
    title: 'Array Sum',
    description: 'Calculate the sum of all elements in an array',
    difficulty: 'Easy',
    points: 50,
    timeLimit: 15,
    language: 'python',
    completed: true,
    streak: 7
  },
  {
    id: 'daily-2',
    title: 'String Reversal',
    description: 'Reverse a string without using built-in methods',
    difficulty: 'Easy',
    points: 50,
    timeLimit: 15,
    language: 'javascript',
    completed: false,
    streak: 0
  },
  {
    id: 'daily-3',
    title: 'Prime Numbers',
    description: 'Check if a number is prime',
    difficulty: 'Medium',
    points: 100,
    timeLimit: 20,
    language: 'java',
    completed: false,
    streak: 0
  }
];

const weeklyChallenges = [
  {
    id: 'weekly-1',
    title: 'Data Structure Week',
    description: 'Master arrays, linked lists, and stacks',
    difficulty: 'Medium',
    points: 500,
    timeLimit: 7,
    problems: 15,
    completed: 8,
    participants: 245,
    prize: 'Data Structures Badge',
    endDate: '2024-01-21'
  },
  {
    id: 'weekly-2',
    title: 'Algorithm Marathon',
    description: 'Solve sorting and searching problems',
    difficulty: 'Hard',
    points: 750,
    timeLimit: 7,
    problems: 20,
    completed: 0,
    participants: 189,
    prize: 'Algorithm Master Badge',
    endDate: '2024-01-28'
  },
  {
    id: 'weekly-3',
    title: 'Web Development Sprint',
    description: 'Build responsive web components',
    difficulty: 'Medium',
    points: 600,
    timeLimit: 7,
    problems: 12,
    completed: 0,
    participants: 167,
    prize: 'Frontend Developer Badge',
    endDate: '2024-02-04'
  }
];

const monthlyChallenges = [
  {
    id: 'monthly-1',
    title: 'Code Warrior Championship',
    description: 'Complete coding challenges across multiple languages',
    difficulty: 'Hard',
    points: 2000,
    timeLimit: 30,
    problems: 50,
    completed: 23,
    participants: 834,
    prize: 'Championship Trophy + Premium Course',
    endDate: '2024-01-31',
    rank: 42
  },
  {
    id: 'monthly-2',
    title: 'AI & Machine Learning Quest',
    description: 'Implement basic AI algorithms and ML models',
    difficulty: 'Expert',
    points: 3000,
    timeLimit: 30,
    problems: 25,
    completed: 0,
    participants: 456,
    prize: 'AI Expert Badge + Internship Opportunity',
    endDate: '2024-02-29',
    locked: true
  }
];

const specialQuests = [
  {
    id: 'quest-1',
    title: 'Python Master Journey',
    description: 'Complete the path from beginner to advanced Python developer',
    difficulty: 'Progressive',
    points: 1500,
    stages: 8,
    currentStage: 3,
    requirements: ['Complete 50 Python problems', 'Maintain 14-day streak', 'Pass advanced quiz'],
    rewards: ['Python Master Badge', '500 Bonus Points', 'Exclusive Course Access'],
    timeLimit: 60
  },
  {
    id: 'quest-2',
    title: 'Full Stack Developer',
    description: 'Master both frontend and backend development',
    difficulty: 'Expert',
    points: 2500,
    stages: 12,
    currentStage: 0,
    requirements: ['Complete HTML/CSS track', 'Build 3 React projects', 'Create REST API'],
    rewards: ['Full Stack Badge', 'Job Reference Letter', 'Portfolio Review'],
    timeLimit: 90,
    locked: true
  }
];

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case 'Easy': return 'bg-green-100 text-green-800';
    case 'Medium': return 'bg-yellow-100 text-yellow-800';
    case 'Hard': return 'bg-red-100 text-red-800';
    case 'Expert': return 'bg-purple-100 text-purple-800';
    case 'Progressive': return 'bg-blue-100 text-blue-800';
    default: return 'bg-gray-100 text-gray-800';
  }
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

export function Challenges({ userData, onUpdateProgress, onNavigateToPlayground }: ChallengesProps) {
  const [selectedTab, setSelectedTab] = useState('daily');

  const completeDailyChallenge = (challengeId: string) => {
    // Award points and update progress
    onUpdateProgress(30, 'python');
    
    // Trigger immediate streak feedback if this extends their streak
    if ((window as any).triggerFeedback) {
      setTimeout(() => {
        (window as any).triggerFeedback({
          type: 'streak',
          title: 'Daily Challenge Complete!',
          description: `Challenge completed! Your coding streak continues!`,
          value: userData.currentStreak + 1,
          icon: Flame,
          color: 'border-orange-400'
        });
      }, 500);
    }
    
    // Mock completion logic
    console.log(`Completed challenge: ${challengeId}`);
  };

  const formatTimeLeft = (endDate: string) => {
    const end = new Date(endDate);
    const now = new Date();
    const diff = end.getTime() - now.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ${hours}h left`;
    if (hours > 0) return `${hours}h left`;
    return 'Ending soon';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold">Coding Challenges</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Test your skills with daily challenges, compete in weekly contests, and embark on epic coding quests!
        </p>
        
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
          <div className="bg-gradient-to-r from-orange-100 to-red-100 p-4 rounded-lg">
            <div className="flex items-center justify-center space-x-2">
              <Flame className="w-5 h-5 text-orange-600" />
              <span className="font-medium">{userData.currentStreak} Day Streak</span>
            </div>
          </div>
          <div className="bg-gradient-to-r from-blue-100 to-indigo-100 p-4 rounded-lg">
            <div className="flex items-center justify-center space-x-2">
              <Trophy className="w-5 h-5 text-blue-600" />
              <span className="font-medium">{userData.challengesCompleted} Completed</span>
            </div>
          </div>
          <div className="bg-gradient-to-r from-green-100 to-emerald-100 p-4 rounded-lg">
            <div className="flex items-center justify-center space-x-2">
              <Crown className="w-5 h-5 text-green-600" />
              <span className="font-medium">Level {userData.level}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Challenge Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="daily" className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>Daily</span>
          </TabsTrigger>
          <TabsTrigger value="weekly" className="flex items-center space-x-2">
            <Target className="w-4 h-4" />
            <span>Weekly</span>
          </TabsTrigger>
          <TabsTrigger value="monthly" className="flex items-center space-x-2">
            <Trophy className="w-4 h-4" />
            <span>Monthly</span>
          </TabsTrigger>
          <TabsTrigger value="quests" className="flex items-center space-x-2">
            <Award className="w-4 h-4" />
            <span>Quests</span>
          </TabsTrigger>
        </TabsList>

        {/* Daily Challenges */}
        <TabsContent value="daily" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>Daily Challenges</span>
                <Badge variant="secondary">Resets in 8h 34m</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dailyChallenges.map((challenge) => (
                  <div
                    key={challenge.id}
                    className={`p-4 border rounded-lg transition-all hover:shadow-md ${
                      challenge.completed ? 'bg-green-50 border-green-200' : 'bg-white hover:border-blue-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">{getLanguageIcon(challenge.language)}</div>
                        <div>
                          <h4 className="font-medium flex items-center space-x-2">
                            <span>{challenge.title}</span>
                            {challenge.completed && <CheckCircle className="w-4 h-4 text-green-600" />}
                          </h4>
                          <p className="text-sm text-muted-foreground">{challenge.description}</p>
                          <div className="flex items-center space-x-3 mt-2">
                            <Badge variant="secondary" className={getDifficultyColor(challenge.difficulty)}>
                              {challenge.difficulty}
                            </Badge>
                            <div className="flex items-center space-x-1 text-sm">
                              <Star className="w-3 h-3 text-yellow-500" />
                              <span>{challenge.points} pts</span>
                            </div>
                            <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              <span>{challenge.timeLimit} min</span>
                            </div>
                            {challenge.streak > 0 && (
                              <div className="flex items-center space-x-1 text-sm">
                                <Flame className="w-3 h-3 text-orange-500" />
                                <span>{challenge.streak} streak</span>
                              </div>
                            )}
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
                          <Button onClick={onNavigateToPlayground}>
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
        </TabsContent>

        {/* Weekly Challenges */}
        <TabsContent value="weekly" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {weeklyChallenges.map((challenge) => (
              <Card key={challenge.id} className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{challenge.title}</span>
                    <Badge variant="secondary" className={getDifficultyColor(challenge.difficulty)}>
                      {challenge.difficulty}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{challenge.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{challenge.completed}/{challenge.problems} problems</span>
                    </div>
                    <Progress value={(challenge.completed / challenge.problems) * 100} />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span>{challenge.points} points</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4 text-blue-500" />
                      <span>{challenge.participants} participants</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4 text-orange-500" />
                      <span>{formatTimeLeft(challenge.endDate)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Gift className="w-4 h-4 text-purple-500" />
                      <span className="truncate">{challenge.prize}</span>
                    </div>
                  </div>
                  
                  <Button className="w-full" onClick={onNavigateToPlayground}>
                    {challenge.completed > 0 ? 'Continue Challenge' : 'Start Challenge'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Monthly Challenges */}
        <TabsContent value="monthly" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {monthlyChallenges.map((challenge) => (
              <Card key={challenge.id} className={`border-0 shadow-lg ${challenge.locked ? 'opacity-75' : ''}`}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span>{challenge.title}</span>
                      {challenge.locked && <Lock className="w-4 h-4 text-gray-500" />}
                    </div>
                    <Badge variant="secondary" className={getDifficultyColor(challenge.difficulty)}>
                      {challenge.difficulty}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{challenge.description}</p>
                  
                  {!challenge.locked && (
                    <>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{challenge.completed}/{challenge.problems} problems</span>
                        </div>
                        <Progress value={(challenge.completed / challenge.problems) * 100} />
                      </div>
                      
                      {challenge.rank && (
                        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-3 rounded-lg border border-yellow-200">
                          <div className="flex items-center space-x-2">
                            <Crown className="w-5 h-5 text-yellow-600" />
                            <span className="font-medium text-yellow-800">Current Rank: #{challenge.rank}</span>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                  
                  <div className="grid grid-cols-1 gap-3 text-sm">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span>{challenge.points} points</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4 text-blue-500" />
                      <span>{challenge.participants} participants</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4 text-orange-500" />
                      <span>{formatTimeLeft(challenge.endDate)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Gift className="w-4 h-4 text-purple-500" />
                      <span className="text-xs">{challenge.prize}</span>
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full" 
                    disabled={challenge.locked}
                    onClick={onNavigateToPlayground}
                  >
                    {challenge.locked ? (
                      <span className="flex items-center space-x-2">
                        <Lock className="w-4 h-4" />
                        <span>Requires Level 15</span>
                      </span>
                    ) : challenge.completed > 0 ? (
                      'Continue Challenge'
                    ) : (
                      'Join Challenge'
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Special Quests */}
        <TabsContent value="quests" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {specialQuests.map((quest) => (
              <Card key={quest.id} className={`border-0 shadow-lg ${quest.locked ? 'opacity-75' : ''}`}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span>{quest.title}</span>
                      {quest.locked && <Lock className="w-4 h-4 text-gray-500" />}
                    </div>
                    <Badge variant="secondary" className={getDifficultyColor(quest.difficulty)}>
                      {quest.difficulty}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{quest.description}</p>
                  
                  {!quest.locked && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Quest Progress</span>
                        <span>Stage {quest.currentStage}/{quest.stages}</span>
                      </div>
                      <Progress value={(quest.currentStage / quest.stages) * 100} />
                    </div>
                  )}
                  
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-sm mb-2">Requirements:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {quest.requirements.map((req, index) => (
                          <li key={index} className="flex items-center space-x-2">
                            <CheckCircle className="w-3 h-3 text-green-500" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-sm mb-2">Rewards:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {quest.rewards.map((reward, index) => (
                          <li key={index} className="flex items-center space-x-2">
                            <Gift className="w-3 h-3 text-purple-500" />
                            <span>{reward}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span>{quest.points} points</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4 text-orange-500" />
                      <span>{quest.timeLimit} days</span>
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full" 
                    disabled={quest.locked}
                    onClick={onNavigateToPlayground}
                  >
                    {quest.locked ? (
                      <span className="flex items-center space-x-2">
                        <Lock className="w-4 h-4" />
                        <span>Complete Python Track First</span>
                      </span>
                    ) : quest.currentStage > 0 ? (
                      'Continue Quest'
                    ) : (
                      'Start Quest'
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}