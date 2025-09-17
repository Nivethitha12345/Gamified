import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { 
  User, 
  Settings, 
  Trophy, 
  Code, 
  Calendar,
  Target,
  Star,
  Edit,
  Save,
  X,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Award,
  TrendingUp,
  Activity
} from 'lucide-react';

interface UserData {
  id: string;
  name: string;
  email: string;
  year: string;
  department: string;
  avatar: string;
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

interface ProfileProps {
  userData: UserData;
  onUpdateProfile: (userData: UserData) => void;
}

const socialLinks = {
  github: 'alexjohnson',
  linkedin: 'alex-johnson-dev',
  email: 'alex.johnson@kingston.edu',
  phone: '+91 98765 43210'
};

const skills = [
  { name: 'Python', level: 85, category: 'Programming' },
  { name: 'JavaScript', level: 70, category: 'Programming' },
  { name: 'React', level: 65, category: 'Framework' },
  { name: 'Java', level: 60, category: 'Programming' },
  { name: 'Data Structures', level: 75, category: 'Concept' },
  { name: 'Algorithms', level: 70, category: 'Concept' },
  { name: 'Database Design', level: 55, category: 'Database' },
  { name: 'Git/GitHub', level: 80, category: 'Tools' }
];

const activityData = [
  { date: '2024-01-15', problems: 4, points: 180 },
  { date: '2024-01-14', problems: 3, points: 150 },
  { date: '2024-01-13', problems: 5, points: 220 },
  { date: '2024-01-12', problems: 2, points: 90 },
  { date: '2024-01-11', problems: 6, points: 280 },
  { date: '2024-01-10', problems: 3, points: 140 },
  { date: '2024-01-09', problems: 4, points: 170 }
];

const certifications = [
  {
    title: 'Python Programming Fundamentals',
    issuer: 'Kingston Engineering College',
    date: '2024-01-10',
    credentialId: 'KEC-PY-2024-001',
    skills: ['Python', 'Programming Basics', 'Data Types']
  },
  {
    title: 'JavaScript Intermediate',
    issuer: 'Kingston Engineering College',
    date: '2023-12-15',
    credentialId: 'KEC-JS-2023-045',
    skills: ['JavaScript', 'DOM Manipulation', 'Async Programming']
  },
  {
    title: 'Problem Solving Excellence',
    issuer: 'Kingston Engineering College',
    date: '2023-11-20',
    credentialId: 'KEC-PS-2023-078',
    skills: ['Algorithms', 'Data Structures', 'Logic Building']
  }
];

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

const getSkillColor = (level: number) => {
  if (level >= 80) return 'bg-green-500';
  if (level >= 60) return 'bg-blue-500';
  if (level >= 40) return 'bg-yellow-500';
  return 'bg-gray-500';
};

export function Profile({ userData, onUpdateProfile }: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(userData);

  const handleSave = () => {
    onUpdateProfile(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(userData);
    setIsEditing(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold">Profile</h2>
        <p className="text-muted-foreground">Manage your account and track your coding journey</p>
      </div>

      {/* Profile Overview */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
            <div className="text-center md:text-left">
              <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center text-3xl font-bold mx-auto md:mx-0 mb-4">
                {userData.avatar}
              </div>
              <h3 className="text-2xl font-bold">{userData.name}</h3>
              <p className="text-blue-100">{userData.department}</p>
              <p className="text-blue-200 text-sm">{userData.year} • {userData.email}</p>
              
              <div className="flex items-center justify-center md:justify-start space-x-4 mt-4">
                <Github className="w-5 h-5 cursor-pointer hover:text-blue-200" />
                <Linkedin className="w-5 h-5 cursor-pointer hover:text-blue-200" />
                <Mail className="w-5 h-5 cursor-pointer hover:text-blue-200" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center flex-1">
              <div>
                <div className="text-3xl font-bold">{userData.level}</div>
                <div className="text-blue-200">Level</div>
              </div>
              <div>
                <div className="text-3xl font-bold">{userData.totalPoints.toLocaleString()}</div>
                <div className="text-blue-200">Points</div>
              </div>
              <div>
                <div className="text-3xl font-bold">{userData.problemsSolved}</div>
                <div className="text-blue-200">Problems</div>
              </div>
              <div>
                <div className="text-3xl font-bold">{userData.currentStreak}</div>
                <div className="text-blue-200">Streak</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Profile Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="stats">Statistics</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="certifications">Certificates</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Personal Information */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <User className="w-5 h-5" />
                    <span>Personal Information</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    {isEditing ? <X className="w-4 h-4" /> : <Edit className="w-4 h-4" />}
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isEditing ? (
                  <>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Full Name</label>
                      <Input
                        value={editData.name}
                        onChange={(e) => setEditData({...editData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Email</label>
                      <Input
                        value={editData.email}
                        onChange={(e) => setEditData({...editData, email: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Department</label>
                      <Select value={editData.department} onValueChange={(value) => setEditData({...editData, department: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Computer Science">Computer Science</SelectItem>
                          <SelectItem value="Information Technology">Information Technology</SelectItem>
                          <SelectItem value="Software Engineering">Software Engineering</SelectItem>
                          <SelectItem value="Data Science">Data Science</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Year</label>
                      <Select value={editData.year} onValueChange={(value) => setEditData({...editData, year: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1st Year">1st Year</SelectItem>
                          <SelectItem value="2nd Year">2nd Year</SelectItem>
                          <SelectItem value="3rd Year">3rd Year</SelectItem>
                          <SelectItem value="4th Year">4th Year</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex space-x-2 pt-4">
                      <Button onClick={handleSave} size="sm">
                        <Save className="w-4 h-4 mr-1" />
                        Save
                      </Button>
                      <Button onClick={handleCancel} variant="outline" size="sm">
                        Cancel
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm text-muted-foreground">Full Name</label>
                        <p className="font-medium">{userData.name}</p>
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground">Email</label>
                        <p className="font-medium">{userData.email}</p>
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground">Department</label>
                        <p className="font-medium">{userData.department}</p>
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground">Year</label>
                        <p className="font-medium">{userData.year}</p>
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground">Student ID</label>
                        <p className="font-medium">KEC2021CS156</p>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Skills & Languages */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Code className="w-5 h-5" />
                  <span>Skills & Languages</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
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
                      <span className="text-sm text-muted-foreground">
                        {data.problemsSolved} solved
                      </span>
                    </div>
                    <Progress value={data.progress} />
                  </div>
                ))}
                
                <div className="pt-4">
                  <h4 className="font-medium mb-3">Technical Skills</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {skills.slice(0, 6).map((skill) => (
                      <div key={skill.name} className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${getSkillColor(skill.level)}`}></div>
                        <span className="text-sm">{skill.name}</span>
                        <span className="text-xs text-muted-foreground">{skill.level}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Learning Goals */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="w-5 h-5" />
                <span>Learning Goals</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Daily Goal</span>
                    <span className="text-sm text-muted-foreground">3/3 problems</span>
                  </div>
                  <Progress value={100} />
                  <p className="text-xs text-muted-foreground">Goal achieved! 🎉</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Weekly Goal</span>
                    <span className="text-sm text-muted-foreground">18/20 problems</span>
                  </div>
                  <Progress value={90} />
                  <p className="text-xs text-muted-foreground">2 more to go!</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Monthly Goal</span>
                    <span className="text-sm text-muted-foreground">67/80 problems</span>
                  </div>
                  <Progress value={84} />
                  <p className="text-xs text-muted-foreground">On track!</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Statistics Tab */}
        <TabsContent value="stats" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-0 shadow-md">
              <CardContent className="p-6 text-center">
                <Activity className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                <div className="text-2xl font-bold">{userData.totalPoints.toLocaleString()}</div>
                <div className="text-muted-foreground">Total Points</div>
                <div className="text-sm text-green-600 mt-1">+420 this week</div>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-md">
              <CardContent className="p-6 text-center">
                <Trophy className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
                <div className="text-2xl font-bold">{userData.problemsSolved}</div>
                <div className="text-muted-foreground">Problems Solved</div>
                <div className="text-sm text-blue-600 mt-1">18 this week</div>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-md">
              <CardContent className="p-6 text-center">
                <Calendar className="w-8 h-8 mx-auto mb-2 text-orange-500" />
                <div className="text-2xl font-bold">{userData.currentStreak}</div>
                <div className="text-muted-foreground">Current Streak</div>
                <div className="text-sm text-muted-foreground mt-1">Best: {userData.longestStreak} days</div>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-md">
              <CardContent className="p-6 text-center">
                <Star className="w-8 h-8 mx-auto mb-2 text-purple-500" />
                <div className="text-2xl font-bold">{userData.challengesCompleted}</div>
                <div className="text-muted-foreground">Challenges Won</div>
                <div className="text-sm text-green-600 mt-1">Top 15% rank</div>
              </CardContent>
            </Card>
          </div>

          {/* Activity Chart */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5" />
                <span>Recent Activity</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-7 gap-2">
                  {activityData.reverse().map((day, index) => (
                    <div key={index} className="text-center">
                      <div className="text-xs text-muted-foreground mb-2">
                        {new Date(day.date).toLocaleDateString('en', { weekday: 'short' })}
                      </div>
                      <div
                        className="h-16 bg-blue-500 rounded flex items-end justify-center text-white text-xs font-medium"
                        style={{ opacity: day.problems / 6 }}
                      >
                        {day.problems > 0 && <span className="mb-1">{day.problems}</span>}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {day.points}pts
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Achievements Tab */}
        <TabsContent value="achievements" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="w-5 h-5" />
                <span>Badges & Achievements</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {userData.badges.map((badge, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                      <Trophy className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">{badge}</p>
                      <p className="text-sm text-muted-foreground">Earned recently</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Certifications Tab */}
        <TabsContent value="certifications" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="w-5 h-5" />
                <span>Certifications</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="border border-border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium">{cert.title}</h4>
                        <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                        <p className="text-xs text-muted-foreground">Issued: {cert.date}</p>
                        <p className="text-xs text-muted-foreground">Credential ID: {cert.credentialId}</p>
                        
                        <div className="flex flex-wrap gap-1 mt-2">
                          {cert.skills.map((skill, skillIndex) => (
                            <Badge key={skillIndex} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        View Certificate
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="w-5 h-5" />
                <span>Account Settings</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="font-medium">Daily Goal</label>
                  <Select value={userData.dailyGoal.toString()} onValueChange={(value) => onUpdateProfile({...userData, dailyGoal: parseInt(value)})}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 problem</SelectItem>
                      <SelectItem value="2">2 problems</SelectItem>
                      <SelectItem value="3">3 problems</SelectItem>
                      <SelectItem value="5">5 problems</SelectItem>
                      <SelectItem value="10">10 problems</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="font-medium">Weekly Goal</label>
                  <Select value={userData.weeklyGoal.toString()} onValueChange={(value) => onUpdateProfile({...userData, weeklyGoal: parseInt(value)})}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10 problems</SelectItem>
                      <SelectItem value="15">15 problems</SelectItem>
                      <SelectItem value="20">20 problems</SelectItem>
                      <SelectItem value="30">30 problems</SelectItem>
                      <SelectItem value="50">50 problems</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="font-medium">Monthly Goal</label>
                  <Select value={userData.monthlyGoal.toString()} onValueChange={(value) => onUpdateProfile({...userData, monthlyGoal: parseInt(value)})}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="50">50 problems</SelectItem>
                      <SelectItem value="80">80 problems</SelectItem>
                      <SelectItem value="100">100 problems</SelectItem>
                      <SelectItem value="150">150 problems</SelectItem>
                      <SelectItem value="200">200 problems</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}