import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback } from './ui/avatar';
import { 
  Users, 
  Star, 
  Crown, 
  BookOpen, 
  MessageCircle, 
  Award,
  TrendingUp,
  User,
  Heart,
  Calendar,
  Clock,
  CheckCircle,
  Target,
  Lightbulb,
  Gift
} from 'lucide-react';

interface MentorshipSystemProps {
  userData: any;
  onUpdateProgress: (points: number, language?: string) => void;
}

interface Mentor {
  id: string;
  name: string;
  avatar: string;
  level: number;
  specialties: string[];
  rating: number;
  studentsHelped: number;
  responseTime: string;
  status: 'available' | 'busy' | 'offline';
  bio: string;
  achievements: string[];
}

interface MentorshipSession {
  id: string;
  mentorName: string;
  topic: string;
  scheduledTime: string;
  duration: number;
  status: 'upcoming' | 'completed' | 'cancelled';
  rating?: number;
  feedback?: string;
}

interface StudyGroup {
  id: string;
  name: string;
  description: string;
  members: number;
  maxMembers: number;
  level: string;
  topic: string;
  nextSession: string;
  isJoined: boolean;
}

export function MentorshipSystem({ userData, onUpdateProgress }: MentorshipSystemProps) {
  const [activeTab, setActiveTab] = useState('mentors');
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);

  const mentors: Mentor[] = [
    {
      id: 'mentor-1',
      name: 'Dr. Sarah Chen',
      avatar: 'SC',
      level: 25,
      specialties: ['Python', 'Algorithms', 'Data Structures'],
      rating: 4.9,
      studentsHelped: 127,
      responseTime: '< 2 hours',
      status: 'available',
      bio: 'PhD in Computer Science with 10 years of industry experience. Passionate about helping students master algorithms and data structures.',
      achievements: ['Algorithm Master', 'Teaching Excellence', 'Student Favorite']
    },
    {
      id: 'mentor-2',
      name: 'Alex Rodriguez',
      avatar: 'AR',
      level: 22,
      specialties: ['JavaScript', 'React', 'Web Development'],
      rating: 4.8,
      studentsHelped: 89,
      responseTime: '< 4 hours',
      status: 'available',
      bio: 'Full-stack developer at a top tech company. Love teaching modern web development and best practices.',
      achievements: ['Web Wizard', 'React Expert', 'Mentor of the Month']
    },
    {
      id: 'mentor-3',
      name: 'Emily Wang',
      avatar: 'EW',
      level: 20,
      specialties: ['Java', 'OOP', 'System Design'],
      rating: 4.7,
      studentsHelped: 74,
      responseTime: '< 6 hours',
      status: 'busy',
      bio: 'Software architect with expertise in large-scale systems. Here to help you understand object-oriented programming.',
      achievements: ['Java Guru', 'System Architect', 'Problem Solver']
    }
  ];

  const sessions: MentorshipSession[] = [
    {
      id: 'session-1',
      mentorName: 'Dr. Sarah Chen',
      topic: 'Binary Search Trees',
      scheduledTime: '2025-01-15T16:00:00Z',
      duration: 60,
      status: 'upcoming'
    },
    {
      id: 'session-2',
      mentorName: 'Alex Rodriguez',
      topic: 'React Hooks Deep Dive',
      scheduledTime: '2025-01-12T14:00:00Z',
      duration: 45,
      status: 'completed',
      rating: 5,
      feedback: 'Excellent explanation of useEffect and custom hooks!'
    }
  ];

  const studyGroups: StudyGroup[] = [
    {
      id: 'group-1',
      name: 'Algorithm Study Circle',
      description: 'Weekly discussions on classic algorithms and problem-solving techniques',
      members: 8,
      maxMembers: 12,
      level: 'Intermediate',
      topic: 'Dynamic Programming',
      nextSession: '2025-01-16T19:00:00Z',
      isJoined: true
    },
    {
      id: 'group-2',
      name: 'Python Beginners Unite',
      description: 'Learn Python fundamentals together with peer support',
      members: 15,
      maxMembers: 20,
      level: 'Beginner',
      topic: 'Object-Oriented Programming',
      nextSession: '2025-01-17T18:00:00Z',
      isJoined: false
    },
    {
      id: 'group-3',
      name: 'Web Dev Workshop',
      description: 'Build real projects and learn modern web technologies',
      members: 6,
      maxMembers: 10,
      level: 'Advanced',
      topic: 'Full-Stack Project',
      nextSession: '2025-01-18T20:00:00Z',
      isJoined: false
    }
  ];

  const requestMentorship = (mentorId: string) => {
    console.log(`Requesting mentorship from: ${mentorId}`);
    
    if ((window as any).triggerFeedback) {
      (window as any).triggerFeedback({
        type: 'achievement',
        title: 'Mentorship Requested!',
        description: 'Your mentor will respond soon. Keep learning!',
        icon: Users,
        color: 'border-blue-400'
      });
    }
  };

  const joinStudyGroup = (groupId: string) => {
    console.log(`Joining study group: ${groupId}`);
    
    if ((window as any).triggerFeedback) {
      (window as any).triggerFeedback({
        type: 'achievement',
        title: 'Study Group Joined!',
        description: 'Welcome to the learning community!',
        icon: Users,
        color: 'border-green-400'
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500';
      case 'busy': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getTimeUntil = (dateTime: string) => {
    const target = new Date(dateTime);
    const now = new Date();
    const diff = target.getTime() - now.getTime();
    
    if (diff <= 0) return 'Now';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h`;
    return 'Soon';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold">Learning Community</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Connect with mentors, join study groups, and accelerate your learning journey together!
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="mentors" className="flex items-center space-x-2">
            <Crown className="w-4 h-4" />
            <span>Mentors</span>
          </TabsTrigger>
          <TabsTrigger value="sessions" className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>My Sessions</span>
          </TabsTrigger>
          <TabsTrigger value="study-groups" className="flex items-center space-x-2">
            <Users className="w-4 h-4" />
            <span>Study Groups</span>
          </TabsTrigger>
        </TabsList>

        {/* Mentors */}
        <TabsContent value="mentors" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {mentors.map((mentor) => (
              <motion.div
                key={mentor.id}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-start space-x-4">
                      <div className="relative">
                        <Avatar className="w-16 h-16">
                          <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-lg font-bold">
                            {mentor.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${getStatusColor(mentor.status)} rounded-full border-2 border-white`}></div>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{mentor.name}</CardTitle>
                          <Badge variant="secondary">Level {mentor.level}</Badge>
                        </div>
                        
                        <div className="flex items-center space-x-1 mt-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span className="text-sm font-medium">{mentor.rating}</span>
                          <span className="text-sm text-muted-foreground">({mentor.studentsHelped} helped)</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{mentor.bio}</p>
                    
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Specialties:</p>
                      <div className="flex flex-wrap gap-1">
                        {mentor.specialties.map((specialty) => (
                          <Badge key={specialty} variant="outline" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Achievements:</p>
                      <div className="flex flex-wrap gap-1">
                        {mentor.achievements.map((achievement) => (
                          <Badge key={achievement} className="text-xs bg-yellow-100 text-yellow-800">
                            <Award className="w-3 h-3 mr-1" />
                            {achievement}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center space-x-1">
                        <Clock className="w-4 h-4 text-blue-500" />
                        <span>Responds in {mentor.responseTime}</span>
                      </span>
                      <span className="flex items-center space-x-1 capitalize">
                        <span className={`w-2 h-2 rounded-full ${getStatusColor(mentor.status)}`}></span>
                        <span>{mentor.status}</span>
                      </span>
                    </div>
                    
                    <Button 
                      className="w-full"
                      onClick={() => requestMentorship(mentor.id)}
                      disabled={mentor.status === 'offline'}
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Request Mentorship
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Sessions */}
        <TabsContent value="sessions" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upcoming Sessions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Upcoming Sessions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {sessions.filter(s => s.status === 'upcoming').map((session) => (
                  <motion.div
                    key={session.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="p-4 border rounded-lg bg-blue-50"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{session.topic}</h4>
                      <Badge variant="outline">{getTimeUntil(session.scheduledTime)}</Badge>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2">with {session.mentorName}</p>
                    
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="flex items-center space-x-1">
                        <Clock className="w-4 h-4 text-blue-500" />
                        <span>{session.duration} minutes</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4 text-green-500" />
                        <span>{new Date(session.scheduledTime).toLocaleDateString()}</span>
                      </span>
                    </div>
                  </motion.div>
                ))}
                
                {sessions.filter(s => s.status === 'upcoming').length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Calendar className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No upcoming sessions</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Completed Sessions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>Completed Sessions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {sessions.filter(s => s.status === 'completed').map((session) => (
                  <motion.div
                    key={session.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="p-4 border rounded-lg bg-green-50"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{session.topic}</h4>
                      {session.rating && (
                        <div className="flex items-center space-x-1">
                          {[...Array(session.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2">with {session.mentorName}</p>
                    
                    {session.feedback && (
                      <p className="text-sm italic text-green-700 bg-green-100 p-2 rounded">
                        "{session.feedback}"
                      </p>
                    )}
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Study Groups */}
        <TabsContent value="study-groups" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {studyGroups.map((group) => (
              <motion.div
                key={group.id}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{group.name}</CardTitle>
                      <Badge className={group.isJoined ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                        {group.level}
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{group.description}</p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Members</span>
                        <span>{group.members}/{group.maxMembers}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full" 
                          style={{ width: `${(group.members / group.maxMembers) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Target className="w-4 h-4 text-purple-500" />
                        <span className="text-sm">Current Topic: {group.topic}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-blue-500" />
                        <span className="text-sm">Next Session: {getTimeUntil(group.nextSession)}</span>
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full"
                      variant={group.isJoined ? "secondary" : "default"}
                      onClick={() => group.isJoined ? null : joinStudyGroup(group.id)}
                    >
                      {group.isJoined ? (
                        <>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Joined
                        </>
                      ) : (
                        <>
                          <Users className="w-4 h-4 mr-2" />
                          Join Group
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}