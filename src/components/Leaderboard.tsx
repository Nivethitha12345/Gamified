import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar } from './ui/avatar';
import { 
  Trophy, 
  Medal, 
  Crown, 
  TrendingUp, 
  Flame, 
  Calendar,
  Users,
  Star,
  Target,
  Zap,
  Award,
  Swords,
  Timer,
  ChevronUp,
  ChevronDown,
  Minus
} from 'lucide-react';

interface UserData {
  name: string;
  totalPoints: number;
  currentStreak: number;
  problemsSolved: number;
  level: number;
}

interface LeaderboardProps {
  userData: UserData;
}

const globalLeaderboard = [
  {
    rank: 1,
    name: 'Rajesh Kumar',
    department: 'Computer Science',
    year: '4th Year',
    points: 4850,
    level: 24,
    streak: 45,
    problemsSolved: 289,
    avatar: 'RK',
    badges: ['Python Master', 'Algorithm Expert', 'Streak Champion'],
    change: 0,
    isCurrentUser: false
  },
  {
    rank: 2,
    name: 'Priya Sharma',
    department: 'Information Technology',
    year: '3rd Year',
    points: 4320,
    level: 21,
    streak: 32,
    problemsSolved: 245,
    avatar: 'PS',
    badges: ['JavaScript Pro', 'Speed Coder', 'Team Player'],
    change: 1,
    isCurrentUser: false
  },
  {
    rank: 3,
    name: 'Alex Johnson',
    department: 'Computer Science',
    year: '3rd Year',
    points: 2450,
    level: 12,
    streak: 7,
    problemsSolved: 156,
    avatar: 'AJ',
    badges: ['Python Master', 'Streak Champion', 'Algorithm Expert'],
    change: -1,
    isCurrentUser: true
  },
  {
    rank: 4,
    name: 'Sarah Chen',
    department: 'Software Engineering',
    year: '2nd Year',
    points: 3890,
    level: 19,
    streak: 28,
    problemsSolved: 198,
    avatar: 'SC',
    badges: ['Java Expert', 'Problem Solver', 'Rising Star'],
    change: 2,
    isCurrentUser: false
  },
  {
    rank: 5,
    name: 'Michael Brown',
    department: 'Computer Science',
    year: '4th Year',
    points: 3650,
    level: 18,
    streak: 15,
    problemsSolved: 187,
    avatar: 'MB',
    badges: ['C++ Master', 'Data Structures', 'Consistent'],
    change: -1,
    isCurrentUser: false
  }
];

const weeklyLeaderboard = [
  {
    rank: 1,
    name: 'Sarah Chen',
    department: 'Software Engineering',
    year: '2nd Year',
    weeklyPoints: 890,
    problemsThisWeek: 23,
    avatar: 'SC',
    change: 3,
    isCurrentUser: false
  },
  {
    rank: 2,
    name: 'Alex Johnson',
    department: 'Computer Science',
    year: '3rd Year',
    weeklyPoints: 750,
    problemsThisWeek: 18,
    avatar: 'AJ',
    change: 0,
    isCurrentUser: true
  },
  {
    rank: 3,
    name: 'Priya Sharma',
    department: 'Information Technology',
    year: '3rd Year',
    weeklyPoints: 680,
    problemsThisWeek: 16,
    avatar: 'PS',
    change: -1,
    isCurrentUser: false
  }
];

const departmentLeaderboard = [
  {
    rank: 1,
    department: 'Computer Science',
    members: 45,
    totalPoints: 89450,
    avgPoints: 1988,
    topPerformer: 'Rajesh Kumar',
    badge: 'Code Champions'
  },
  {
    rank: 2,
    department: 'Information Technology',
    members: 38,
    totalPoints: 72340,
    avgPoints: 1904,
    topPerformer: 'Priya Sharma',
    badge: 'Tech Titans'
  },
  {
    rank: 3,
    department: 'Software Engineering',
    members: 32,
    totalPoints: 58920,
    avgPoints: 1841,
    topPerformer: 'Sarah Chen',
    badge: 'Dev Dynamos'
  }
];

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Crown className="w-6 h-6 text-yellow-500" />;
    case 2:
      return <Medal className="w-6 h-6 text-gray-400" />;
    case 3:
      return <Award className="w-6 h-6 text-orange-500" />;
    default:
      return (
        <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs font-medium text-gray-600">
          {rank}
        </div>
      );
  }
};

const getChangeIndicator = (change: number) => {
  if (change > 0) {
    return (
      <div className="flex items-center space-x-1 text-green-600">
        <ChevronUp className="w-3 h-3" />
        <span className="text-xs">+{change}</span>
      </div>
    );
  } else if (change < 0) {
    return (
      <div className="flex items-center space-x-1 text-red-600">
        <ChevronDown className="w-3 h-3" />
        <span className="text-xs">{change}</span>
      </div>
    );
  }
  return (
    <div className="flex items-center space-x-1 text-gray-400">
      <Minus className="w-3 h-3" />
      <span className="text-xs">0</span>
    </div>
  );
};

export function Leaderboard({ userData }: LeaderboardProps) {
  const [selectedTab, setSelectedTab] = useState('global');
  
  const currentUserGlobalRank = globalLeaderboard.find(user => user.isCurrentUser)?.rank || 0;
  const currentUserWeeklyRank = weeklyLeaderboard.find(user => user.isCurrentUser)?.rank || 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold">Leaderboard</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Compete with fellow students and track your progress on the coding leaderboard
        </p>
      </div>

      {/* Current User Stats */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl font-bold">
                {userData.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="text-xl font-bold">{userData.name}</h3>
                <p className="text-blue-100">Computer Science • 3rd Year</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold">#{currentUserGlobalRank}</div>
                <div className="text-blue-200 text-sm">Global Rank</div>
              </div>
              <div>
                <div className="text-2xl font-bold">#{currentUserWeeklyRank}</div>
                <div className="text-blue-200 text-sm">Weekly Rank</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{userData.totalPoints.toLocaleString()}</div>
                <div className="text-blue-200 text-sm">Total Points</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{userData.currentStreak}</div>
                <div className="text-blue-200 text-sm">Day Streak</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Leaderboard Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="global" className="flex items-center space-x-2">
            <Trophy className="w-4 h-4" />
            <span>Global</span>
          </TabsTrigger>
          <TabsTrigger value="weekly" className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>Weekly</span>
          </TabsTrigger>
          <TabsTrigger value="speed" className="flex items-center space-x-2">
            <Timer className="w-4 h-4" />
            <span>Speed</span>
          </TabsTrigger>
          <TabsTrigger value="battles" className="flex items-center space-x-2">
            <Swords className="w-4 h-4" />
            <span>Battles</span>
          </TabsTrigger>
          <TabsTrigger value="department" className="flex items-center space-x-2">
            <Users className="w-4 h-4" />
            <span>Department</span>
          </TabsTrigger>
        </TabsList>

        {/* Global Leaderboard */}
        <TabsContent value="global" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Trophy className="w-5 h-5" />
                <span>Global Rankings</span>
                <Badge variant="secondary">All Time</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {globalLeaderboard.map((user, index) => (
                  <motion.div
                    key={user.rank}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center space-x-4 p-4 rounded-lg transition-colors ${
                      user.isCurrentUser 
                        ? 'bg-blue-50 border-2 border-blue-200' 
                        : 'bg-white hover:bg-gray-50 border border-gray-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      {getRankIcon(user.rank)}
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-medium">
                        {user.avatar}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium">{user.name}</h4>
                        {user.isCurrentUser && <Badge variant="default" className="text-xs">You</Badge>}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {user.department} • {user.year}
                      </div>
                      <div className="flex items-center space-x-2 mt-1">
                        {user.badges.slice(0, 2).map((badge, badgeIndex) => (
                          <Badge key={badgeIndex} variant="outline" className="text-xs">
                            {badge}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="text-right space-y-1">
                      <div className="font-bold text-lg">{user.points.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">points</div>
                    </div>
                    
                    <div className="text-center space-y-1">
                      <div className="flex items-center space-x-1">
                        <Flame className="w-3 h-3 text-orange-500" />
                        <span className="text-sm">{user.streak}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">streak</div>
                    </div>
                    
                    <div className="text-center space-y-1">
                      <div className="text-sm font-medium">{user.problemsSolved}</div>
                      <div className="text-xs text-muted-foreground">solved</div>
                    </div>
                    
                    <div className="text-center">
                      {getChangeIndicator(user.change)}
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Weekly Leaderboard */}
        <TabsContent value="weekly" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>Weekly Rankings</span>
                <Badge variant="secondary">This Week</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {weeklyLeaderboard.map((user, index) => (
                  <motion.div
                    key={user.rank}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center space-x-4 p-4 rounded-lg transition-colors ${
                      user.isCurrentUser 
                        ? 'bg-blue-50 border-2 border-blue-200' 
                        : 'bg-white hover:bg-gray-50 border border-gray-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      {getRankIcon(user.rank)}
                      <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center text-white font-medium">
                        {user.avatar}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium">{user.name}</h4>
                        {user.isCurrentUser && <Badge variant="default" className="text-xs">You</Badge>}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {user.department} • {user.year}
                      </div>
                    </div>
                    
                    <div className="text-right space-y-1">
                      <div className="font-bold text-lg">{user.weeklyPoints}</div>
                      <div className="text-sm text-muted-foreground">weekly pts</div>
                    </div>
                    
                    <div className="text-center space-y-1">
                      <div className="text-sm font-medium">{user.problemsThisWeek}</div>
                      <div className="text-xs text-muted-foreground">problems</div>
                    </div>
                    
                    <div className="text-center">
                      {getChangeIndicator(user.change)}
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Speed Coding */}
        <TabsContent value="speed" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Timer className="w-5 h-5" />
                <span>Speed Coding Champions</span>
                <Badge variant="secondary">Fastest Solutions</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { rank: 1, name: 'Lightning Liu', avatar: 'LL', time: '12.3s', problem: 'Two Sum', points: 150 },
                  { rank: 2, name: 'Flash Foster', avatar: 'FF', time: '14.7s', problem: 'Binary Search', points: 140 },
                  { rank: 3, name: 'Quick Quinn', avatar: 'QQ', time: '18.2s', problem: 'Bubble Sort', points: 130 },
                  { rank: 4, name: 'Rapid Rodriguez', avatar: 'RR', time: '21.5s', problem: 'Palindrome Check', points: 120 },
                  { rank: 5, name: 'Swift Smith', avatar: 'SS', time: '25.1s', problem: 'Fibonacci', points: 110 }
                ].map((user, index) => (
                  <motion.div
                    key={user.rank}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-4 p-4 rounded-lg bg-white hover:bg-gray-50 border border-gray-200"
                  >
                    <div className="flex items-center space-x-3">
                      {getRankIcon(user.rank)}
                      <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center text-white font-medium">
                        {user.avatar}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="font-medium">{user.name}</h4>
                      <div className="text-sm text-muted-foreground">
                        {user.problem}
                      </div>
                    </div>
                    
                    <div className="text-right space-y-1">
                      <div className="font-bold text-lg text-orange-600">{user.time}</div>
                      <div className="text-sm text-muted-foreground">completion</div>
                    </div>
                    
                    <div className="text-center space-y-1">
                      <div className="text-sm font-medium">{user.points}</div>
                      <div className="text-xs text-muted-foreground">points</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Battle Winners */}
        <TabsContent value="battles" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Swords className="w-5 h-5" />
                <span>Battle Champions</span>
                <Badge variant="secondary">1v1 Victories</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { rank: 1, name: 'Battle Master', avatar: 'BM', wins: 23, winRate: 92, streak: 7 },
                  { rank: 2, name: 'Code Warrior', avatar: 'CW', wins: 19, winRate: 86, streak: 4 },
                  { rank: 3, name: 'Duel Destroyer', avatar: 'DD', wins: 17, winRate: 81, streak: 12 },
                  { rank: 4, name: 'Combat Coder', avatar: 'CC', wins: 15, winRate: 75, streak: 2 },
                  { rank: 5, name: 'Fight Finalist', avatar: 'FF', wins: 13, winRate: 72, streak: 6 }
                ].map((user, index) => (
                  <motion.div
                    key={user.rank}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-4 p-4 rounded-lg bg-white hover:bg-gray-50 border border-gray-200"
                  >
                    <div className="flex items-center space-x-3">
                      {getRankIcon(user.rank)}
                      <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-purple-600 rounded-full flex items-center justify-center text-white font-medium">
                        {user.avatar}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="font-medium">{user.name}</h4>
                      <div className="text-sm text-muted-foreground">
                        Win Rate: {user.winRate}%
                      </div>
                    </div>
                    
                    <div className="text-right space-y-1">
                      <div className="font-bold text-lg text-red-600">{user.wins}</div>
                      <div className="text-sm text-muted-foreground">victories</div>
                    </div>
                    
                    <div className="text-center space-y-1">
                      <div className="flex items-center space-x-1">
                        <Flame className="w-3 h-3 text-orange-500" />
                        <span className="text-sm font-medium">{user.streak}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">streak</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Department Leaderboard */}
        <TabsContent value="department" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>Department Rankings</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {departmentLeaderboard.map((dept, index) => (
                  <motion.div
                    key={dept.rank}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-4 p-4 bg-white hover:bg-gray-50 border border-gray-200 rounded-lg transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      {getRankIcon(dept.rank)}
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center text-white font-bold">
                        {dept.department.split(' ').map(w => w[0]).join('')}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="font-medium">{dept.department}</h4>
                      <div className="text-sm text-muted-foreground">
                        {dept.members} members • Top: {dept.topPerformer}
                      </div>
                      <Badge variant="outline" className="mt-1 text-xs">
                        {dept.badge}
                      </Badge>
                    </div>
                    
                    <div className="text-right space-y-1">
                      <div className="font-bold text-lg">{dept.totalPoints.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">total points</div>
                    </div>
                    
                    <div className="text-center space-y-1">
                      <div className="text-sm font-medium">{dept.avgPoints}</div>
                      <div className="text-xs text-muted-foreground">avg/member</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}