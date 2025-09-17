import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Swords, 
  Trophy, 
  Users, 
  Clock, 
  Star, 
  Crown,
  Target,
  Flame,
  Zap,
  Shield,
  Award,
  TrendingUp,
  User,
  Calendar,
  Timer,
  Medal,
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface CompetitiveSystemProps {
  userData: any;
  onUpdateProgress: (points: number, language?: string) => void;
  onNavigateToPlayground: () => void;
}

interface Tournament {
  id: string;
  name: string;
  description: string;
  type: 'speed_coding' | 'algorithm_battle' | 'team_challenge';
  startTime: string;
  duration: number; // minutes
  participants: number;
  maxParticipants: number;
  prize: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  languages: string[];
  registered: boolean;
  status: 'upcoming' | 'live' | 'ended';
}

interface PeerChallenge {
  id: string;
  challenger: string;
  challengerAvatar: string;
  challengerLevel: number;
  problem: string;
  language: string;
  timeLimit: number;
  stakes: number; // points
  status: 'pending' | 'accepted' | 'completed';
  createdAt: string;
}

interface SkillNode {
  id: string;
  name: string;
  description: string;
  category: 'fundamentals' | 'algorithms' | 'data_structures' | 'advanced';
  prerequisites: string[];
  unlocked: boolean;
  completed: boolean;
  progress: number;
  requiredProblems: number;
  xpReward: number;
  badge?: string;
}

export function CompetitiveSystem({ userData, onUpdateProgress, onNavigateToPlayground }: CompetitiveSystemProps) {
  const [activeTab, setActiveTab] = useState('tournaments');
  const [selectedTournament, setSelectedTournament] = useState<Tournament | null>(null);
  const [peerChallenges, setPeerChallenges] = useState<PeerChallenge[]>([]);

  const tournaments: Tournament[] = [
    {
      id: 'speed-1',
      name: 'Lightning Code Sprint',
      description: 'Solve 5 problems as fast as possible',
      type: 'speed_coding',
      startTime: '2025-01-15T20:00:00Z',
      duration: 30,
      participants: 45,
      maxParticipants: 100,
      prize: '500 XP + Speed Demon Badge',
      difficulty: 'intermediate',
      languages: ['python', 'javascript', 'java'],
      registered: false,
      status: 'upcoming'
    },
    {
      id: 'algo-1',
      name: 'Algorithm Arena',
      description: 'Complex algorithmic challenges for the brave',
      type: 'algorithm_battle',
      startTime: '2025-01-16T18:00:00Z',
      duration: 90,
      participants: 23,
      maxParticipants: 50,
      prize: '1000 XP + Algorithm Master Crown',
      difficulty: 'advanced',
      languages: ['python', 'cpp', 'java'],
      registered: true,
      status: 'upcoming'
    },
    {
      id: 'team-1',
      name: 'Trio Programming Challenge',
      description: 'Team up with 2 others to tackle epic problems',
      type: 'team_challenge',
      startTime: '2025-01-17T15:00:00Z',
      duration: 120,
      participants: 18,
      maxParticipants: 30,
      prize: '750 XP each + Team Player Badge',
      difficulty: 'intermediate',
      languages: ['react', 'javascript', 'python'],
      registered: false,
      status: 'upcoming'
    }
  ];

  const skillTree: SkillNode[] = [
    {
      id: 'variables',
      name: 'Variable Mastery',
      description: 'Master the art of storing and manipulating data',
      category: 'fundamentals',
      prerequisites: [],
      unlocked: true,
      completed: true,
      progress: 100,
      requiredProblems: 5,
      xpReward: 100,
      badge: 'Variable Virtuoso'
    },
    {
      id: 'loops',
      name: 'Loop Legends',
      description: 'Become unstoppable with iteration techniques',
      category: 'fundamentals',
      prerequisites: ['variables'],
      unlocked: true,
      completed: true,
      progress: 100,
      requiredProblems: 8,
      xpReward: 150
    },
    {
      id: 'functions',
      name: 'Function Forge',
      description: 'Craft reusable code spells',
      category: 'fundamentals',
      prerequisites: ['loops'],
      unlocked: true,
      completed: false,
      progress: 60,
      requiredProblems: 10,
      xpReward: 200,
      badge: 'Function Master'
    },
    {
      id: 'arrays',
      name: 'Array Architect',
      description: 'Build and manipulate data collections',
      category: 'data_structures',
      prerequisites: ['functions'],
      unlocked: true,
      completed: false,
      progress: 25,
      requiredProblems: 12,
      xpReward: 250
    },
    {
      id: 'sorting',
      name: 'Sorting Sage',
      description: 'Master the ancient algorithms of ordering',
      category: 'algorithms',
      prerequisites: ['arrays'],
      unlocked: false,
      completed: false,
      progress: 0,
      requiredProblems: 15,
      xpReward: 300,
      badge: 'Sort Master'
    },
    {
      id: 'trees',
      name: 'Tree Traverser',
      description: 'Navigate the mystical tree structures',
      category: 'data_structures',
      prerequisites: ['arrays'],
      unlocked: false,
      completed: false,
      progress: 0,
      requiredProblems: 18,
      xpReward: 400
    },
    {
      id: 'dynamic_programming',
      name: 'DP Grandmaster',
      description: 'Unlock the secrets of optimal solutions',
      category: 'advanced',
      prerequisites: ['sorting', 'trees'],
      unlocked: false,
      completed: false,
      progress: 0,
      requiredProblems: 25,
      xpReward: 500,
      badge: 'DP Legend'
    }
  ];

  useEffect(() => {
    // Simulate incoming peer challenges
    const challenges: PeerChallenge[] = [
      {
        id: 'challenge-1',
        challenger: 'Sarah Chen',
        challengerAvatar: 'SC',
        challengerLevel: 14,
        problem: 'Two Sum Problem',
        language: 'python',
        timeLimit: 15,
        stakes: 50,
        status: 'pending',
        createdAt: '2025-01-14T10:30:00Z'
      },
      {
        id: 'challenge-2',
        challenger: 'Mike Rodriguez',
        challengerAvatar: 'MR',
        challengerLevel: 11,
        problem: 'Binary Search Implementation',
        language: 'javascript',
        timeLimit: 20,
        stakes: 75,
        status: 'pending',
        createdAt: '2025-01-14T09:15:00Z'
      }
    ];
    setPeerChallenges(challenges);
  }, []);

  const registerForTournament = (tournamentId: string) => {
    // Mock registration logic
    console.log(`Registered for tournament: ${tournamentId}`);
    
    if ((window as any).triggerFeedback) {
      (window as any).triggerFeedback({
        type: 'achievement',
        title: 'Tournament Registered!',
        description: 'You\'re signed up for the competition. Good luck!',
        icon: Trophy,
        color: 'border-blue-400'
      });
    }
  };

  const acceptPeerChallenge = (challengeId: string) => {
    setPeerChallenges(prev => 
      prev.map(c => c.id === challengeId ? { ...c, status: 'accepted' } : c)
    );
    
    if ((window as any).triggerFeedback) {
      (window as any).triggerFeedback({
        type: 'combo',
        title: 'Challenge Accepted!',
        description: 'Time to prove your coding skills!',
        icon: Swords,
        color: 'border-red-400'
      });
    }
    
    onNavigateToPlayground();
  };

  const getTimeUntilStart = (startTime: string) => {
    const start = new Date(startTime);
    const now = new Date();
    const diff = start.getTime() - now.getTime();
    
    if (diff <= 0) return 'Live now!';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const getTournamentIcon = (type: string) => {
    switch (type) {
      case 'speed_coding': return Timer;
      case 'algorithm_battle': return Swords;
      case 'team_challenge': return Users;
      default: return Trophy;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'fundamentals': return 'from-blue-400 to-blue-600';
      case 'algorithms': return 'from-purple-400 to-purple-600';
      case 'data_structures': return 'from-green-400 to-green-600';
      case 'advanced': return 'from-red-400 to-red-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold">Competitive Arena</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Challenge your peers, climb the skill tree, and prove your coding prowess in tournaments!
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="tournaments" className="flex items-center space-x-2">
            <Trophy className="w-4 h-4" />
            <span>Tournaments</span>
          </TabsTrigger>
          <TabsTrigger value="peer-challenges" className="flex items-center space-x-2">
            <Swords className="w-4 h-4" />
            <span>Challenges</span>
          </TabsTrigger>
          <TabsTrigger value="skill-tree" className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4" />
            <span>Skill Tree</span>
          </TabsTrigger>
          <TabsTrigger value="rankings" className="flex items-center space-x-2">
            <Crown className="w-4 h-4" />
            <span>Rankings</span>
          </TabsTrigger>
        </TabsList>

        {/* Tournaments */}
        <TabsContent value="tournaments" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {tournaments.map((tournament) => {
              const TournamentIcon = getTournamentIcon(tournament.type);
              return (
                <motion.div
                  key={tournament.id}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="h-full">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                            <TournamentIcon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{tournament.name}</CardTitle>
                            <p className="text-sm text-muted-foreground">{tournament.description}</p>
                          </div>
                        </div>
                        <Badge className={getDifficultyColor(tournament.difficulty)}>
                          {tournament.difficulty}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-blue-500" />
                          <span>{getTimeUntilStart(tournament.startTime)}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Timer className="w-4 h-4 text-orange-500" />
                          <span>{tournament.duration} minutes</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4 text-green-500" />
                          <span>{tournament.participants}/{tournament.maxParticipants}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Trophy className="w-4 h-4 text-yellow-500" />
                          <span className="truncate">{tournament.prize}</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <span className="text-sm font-medium">Languages:</span>
                        <div className="flex flex-wrap gap-1">
                          {tournament.languages.map((lang) => (
                            <Badge key={lang} variant="outline" className="text-xs">
                              {lang}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <Button 
                        className="w-full"
                        variant={tournament.registered ? "secondary" : "default"}
                        onClick={() => tournament.registered ? null : registerForTournament(tournament.id)}
                      >
                        {tournament.registered ? 'Registered ✓' : 'Join Tournament'}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </TabsContent>

        {/* Peer Challenges */}
        <TabsContent value="peer-challenges" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Incoming Challenges */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Swords className="w-5 h-5" />
                  <span>Incoming Challenges</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {peerChallenges.filter(c => c.status === 'pending').map((challenge) => (
                  <motion.div
                    key={challenge.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="p-4 border rounded-lg bg-gradient-to-r from-red-50 to-orange-50"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-orange-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                          {challenge.challengerAvatar}
                        </div>
                        <div>
                          <p className="font-medium">{challenge.challenger}</p>
                          <p className="text-xs text-gray-600">Level {challenge.challengerLevel}</p>
                        </div>
                      </div>
                      <Badge variant="destructive" className="text-xs">
                        {challenge.stakes} XP
                      </Badge>
                    </div>
                    
                    <div className="space-y-2 mb-3">
                      <p className="text-sm font-medium">{challenge.problem}</p>
                      <div className="flex items-center space-x-4 text-xs text-gray-600">
                        <span>🐍 {challenge.language}</span>
                        <span>⏱️ {challenge.timeLimit}min</span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button size="sm" onClick={() => acceptPeerChallenge(challenge.id)}>
                        Accept
                      </Button>
                      <Button size="sm" variant="outline">
                        Decline
                      </Button>
                    </div>
                  </motion.div>
                ))}
                
                {peerChallenges.filter(c => c.status === 'pending').length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Swords className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No incoming challenges</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Challenge Someone */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="w-5 h-5" />
                  <span>Challenge a Peer</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Challenge students at your skill level for a friendly competition!
                  </p>
                  
                  <div className="space-y-3">
                    {['Emma Wilson (Level 13)', 'David Kim (Level 12)', 'Lisa Zhang (Level 11)'].map((peer, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                            {peer.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="font-medium">{peer}</span>
                        </div>
                        <Button size="sm" variant="outline">
                          Challenge
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Skill Tree */}
        <TabsContent value="skill-tree" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5" />
                <span>Programming Skill Tree</span>
              </CardTitle>
              <p className="text-muted-foreground">
                Progress through interconnected skills and unlock new abilities
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {skillTree.map((skill) => (
                  <motion.div
                    key={skill.id}
                    whileHover={{ scale: 1.05 }}
                    className={`relative p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      skill.completed 
                        ? 'bg-green-50 border-green-300' 
                        : skill.unlocked 
                          ? 'bg-white border-blue-300 hover:border-blue-400' 
                          : 'bg-gray-50 border-gray-200 opacity-60 cursor-not-allowed'
                    }`}
                  >
                    {/* Category Badge */}
                    <div className={`absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r ${getCategoryColor(skill.category)} rounded-full flex items-center justify-center`}>
                      {skill.category === 'fundamentals' && <Shield className="w-3 h-3 text-white" />}
                      {skill.category === 'algorithms' && <Zap className="w-3 h-3 text-white" />}
                      {skill.category === 'data_structures' && <Target className="w-3 h-3 text-white" />}
                      {skill.category === 'advanced' && <Crown className="w-3 h-3 text-white" />}
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{skill.name}</h4>
                        {skill.completed && <Trophy className="w-5 h-5 text-yellow-500" />}
                      </div>
                      
                      <p className="text-sm text-gray-600">{skill.description}</p>
                      
                      {skill.unlocked && !skill.completed && (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Progress</span>
                            <span>{skill.progress}%</span>
                          </div>
                          <Progress value={skill.progress} className="h-2" />
                          <p className="text-xs text-gray-500">
                            Complete {skill.requiredProblems} problems to unlock
                          </p>
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-500" />
                          <span>{skill.xpReward} XP</span>
                        </span>
                        {skill.badge && (
                          <Badge variant="secondary" className="text-xs">
                            {skill.badge}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Rankings */}
        <TabsContent value="rankings" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RankingCard
              title="Weekly Champions"
              icon={Crown}
              rankings={[
                { rank: 1, name: 'Sarah Chen', level: 14, points: 1250, change: '+2' },
                { rank: 2, name: 'Alex Johnson', level: 12, points: 1180, change: '0' },
                { rank: 3, name: 'Mike Rodriguez', level: 13, points: 1120, change: '-1' },
                { rank: 4, name: 'Emma Wilson', level: 11, points: 1050, change: '+1' },
                { rank: 5, name: 'David Kim', level: 12, points: 980, change: '-2' }
              ]}
            />
            
            <RankingCard
              title="Speed Coding Masters"
              icon={Timer}
              rankings={[
                { rank: 1, name: 'Lightning Liu', level: 15, points: 45, change: '+1', suffix: 'sec avg' },
                { rank: 2, name: 'Flash Foster', level: 13, points: 52, change: '0', suffix: 'sec avg' },
                { rank: 3, name: 'Quick Quinn', level: 14, points: 58, change: '+2', suffix: 'sec avg' },
                { rank: 4, name: 'Rapid Rodriguez', level: 12, points: 63, change: '-1', suffix: 'sec avg' },
                { rank: 5, name: 'Swift Smith', level: 11, points: 71, change: '-1', suffix: 'sec avg' }
              ]}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function RankingCard({ title, icon: Icon, rankings }: { 
  title: string; 
  icon: React.ElementType; 
  rankings: Array<{ rank: number; name: string; level: number; points: number; change: string; suffix?: string; }>; 
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Icon className="w-5 h-5" />
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {rankings.map((entry) => (
            <motion.div
              key={entry.rank}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: entry.rank * 0.1 }}
              className="flex items-center justify-between p-3 rounded-lg bg-gray-50"
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  entry.rank === 1 ? 'bg-yellow-500 text-white' :
                  entry.rank === 2 ? 'bg-gray-400 text-white' :
                  entry.rank === 3 ? 'bg-orange-500 text-white' :
                  'bg-gray-200 text-gray-700'
                }`}>
                  {entry.rank}
                </div>
                <div>
                  <p className="font-medium">{entry.name}</p>
                  <p className="text-xs text-gray-600">Level {entry.level}</p>
                </div>
              </div>
              
              <div className="text-right">
                <p className="font-medium">{entry.points} {entry.suffix || 'pts'}</p>
                <div className={`text-xs flex items-center space-x-1 ${
                  entry.change.startsWith('+') ? 'text-green-600' :
                  entry.change.startsWith('-') ? 'text-red-600' :
                  'text-gray-600'
                }`}>
                  {entry.change !== '0' && (
                    entry.change.startsWith('+') ? 
                      <TrendingUp className="w-3 h-3" /> : 
                      <TrendingUp className="w-3 h-3 rotate-180" />
                  )}
                  <span>{entry.change}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}