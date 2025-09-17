import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { 
  Users, 
  TrendingUp, 
  Clock, 
  Award,
  BarChart3,
  Calendar,
  Download,
  Eye,
  BookOpen,
  Target,
  AlertCircle
} from 'lucide-react';

interface TeacherDashboardProps {
  language: string;
  isOffline: boolean;
}

// Mock student data
const studentsData = [
  {
    id: '1',
    name: 'Priya Sharma',
    grade: '8',
    totalPoints: 1450,
    level: 9,
    gamesCompleted: 28,
    avgScore: 85,
    streak: 7,
    lastActive: '2024-01-15',
    subjectProgress: { math: 90, science: 75, physics: 60, chemistry: 45 }
  },
  {
    id: '2',
    name: 'Raj Patel',
    grade: '7',
    totalPoints: 980,
    level: 6,
    gamesCompleted: 18,
    avgScore: 72,
    streak: 3,
    lastActive: '2024-01-14',
    subjectProgress: { math: 65, science: 80, physics: 55, chemistry: 40 }
  },
  {
    id: '3',
    name: 'Anita Kumar',
    grade: '9',
    totalPoints: 1820,
    level: 12,
    gamesCompleted: 35,
    avgScore: 92,
    streak: 12,
    lastActive: '2024-01-15',
    subjectProgress: { math: 95, science: 88, physics: 85, chemistry: 70 }
  },
  {
    id: '4',
    name: 'Vikram Singh',
    grade: '6',
    totalPoints: 650,
    level: 4,
    gamesCompleted: 12,
    avgScore: 68,
    streak: 2,
    lastActive: '2024-01-13',
    subjectProgress: { math: 55, science: 60, physics: 30, chemistry: 25 }
  }
];

const classAnalytics = {
  totalStudents: 24,
  averageScore: 79,
  totalGamesPlayed: 245,
  activeThisWeek: 18,
  improvementRate: 15,
  subjectPerformance: [
    { subject: 'Mathematics', average: 76, trend: 'up' },
    { subject: 'Science', average: 82, trend: 'up' },
    { subject: 'Physics', average: 68, trend: 'down' },
    { subject: 'Chemistry', average: 58, trend: 'up' }
  ]
};

export function TeacherDashboard({ language, isOffline }: TeacherDashboardProps) {
  const [selectedGrade, setSelectedGrade] = useState('all');
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');

  return (
    <div className="space-y-8">
      {/* Analytics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground">Total Students</p>
                <p className="text-2xl font-bold">{classAnalytics.totalStudents}</p>
              </div>
              <Users className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground">Average Score</p>
                <p className="text-2xl font-bold">{classAnalytics.averageScore}%</p>
              </div>
              <BarChart3 className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground">Games Played</p>
                <p className="text-2xl font-bold">{classAnalytics.totalGamesPlayed}</p>
              </div>
              <Target className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground">Active This Week</p>
                <p className="text-2xl font-bold">{classAnalytics.activeThisWeek}</p>
              </div>
              <Clock className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Select value={selectedGrade} onValueChange={setSelectedGrade}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select Grade" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Grades</SelectItem>
            <SelectItem value="6">Grade 6</SelectItem>
            <SelectItem value="7">Grade 7</SelectItem>
            <SelectItem value="8">Grade 8</SelectItem>
            <SelectItem value="9">Grade 9</SelectItem>
            <SelectItem value="10">Grade 10</SelectItem>
            <SelectItem value="11">Grade 11</SelectItem>
            <SelectItem value="12">Grade 12</SelectItem>
          </SelectContent>
        </Select>

        <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select Timeframe" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="quarter">This Quarter</SelectItem>
            <SelectItem value="year">This Year</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" className="ml-auto">
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      <Tabs defaultValue="students" className="space-y-6">
        <TabsList>
          <TabsTrigger value="students">Student Progress</TabsTrigger>
          <TabsTrigger value="subjects">Subject Analytics</TabsTrigger>
          <TabsTrigger value="engagement">Engagement Metrics</TabsTrigger>
        </TabsList>

        <TabsContent value="students" className="space-y-6">
          {/* Student Performance Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>Individual Student Progress</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {studentsData.map((student) => (
                  <div key={student.id} className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-medium">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h4 className="font-medium">{student.name}</h4>
                          <p className="text-sm text-muted-foreground">Grade {student.grade}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm">
                        <Badge variant="secondary">Level {student.level}</Badge>
                        <div className="text-center">
                          <div className="font-medium">{student.avgScore}%</div>
                          <div className="text-muted-foreground">Avg Score</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium">{student.gamesCompleted}</div>
                          <div className="text-muted-foreground">Games</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium">{student.streak}</div>
                          <div className="text-muted-foreground">Streak</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {Object.entries(student.subjectProgress).map(([subject, progress]) => (
                        <div key={subject} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="capitalize">{subject}</span>
                            <span>{progress}%</span>
                          </div>
                          <Progress value={progress} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="subjects" className="space-y-6">
          {/* Subject Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BookOpen className="w-5 h-5" />
                <span>Subject Performance Overview</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {classAnalytics.subjectPerformance.map((subject) => (
                  <div key={subject.subject} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                        <BookOpen className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-medium">{subject.subject}</h4>
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl font-bold">{subject.average}%</span>
                          <Badge 
                            variant={subject.trend === 'up' ? 'default' : 'destructive'}
                            className="flex items-center space-x-1"
                          >
                            <TrendingUp className="w-3 h-3" />
                            <span>{subject.trend === 'up' ? 'Improving' : 'Needs Attention'}</span>
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <Progress value={subject.average} className="w-32" />
                      <p className="text-sm text-muted-foreground mt-1">Class Average</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertCircle className="w-5 h-5" />
                <span>Teaching Recommendations</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <h4 className="font-medium text-yellow-800">Physics needs attention</h4>
                  <p className="text-sm text-yellow-700">Consider additional practice sessions for force and motion concepts.</p>
                </div>
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-medium text-green-800">Science performance is excellent</h4>
                  <p className="text-sm text-green-700">Students are responding well to ecosystem and biology topics.</p>
                </div>
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-medium text-blue-800">Math skills improving</h4>
                  <p className="text-sm text-blue-700">Algebra games are showing positive results. Continue current approach.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="engagement" className="space-y-6">
          {/* Engagement Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <Calendar className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">4.2</div>
                <div className="text-muted-foreground">Avg Sessions/Week</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">18m</div>
                <div className="text-muted-foreground">Avg Session Time</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Award className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">89%</div>
                <div className="text-muted-foreground">Completion Rate</div>
              </CardContent>
            </Card>
          </div>

          {/* Engagement Details */}
          <Card>
            <CardHeader>
              <CardTitle>Weekly Engagement Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, index) => {
                  const engagement = Math.random() * 100;
                  return (
                    <div key={day} className="flex items-center space-x-4">
                      <div className="w-20 text-sm">{day}</div>
                      <div className="flex-1">
                        <Progress value={engagement} />
                      </div>
                      <div className="w-16 text-sm text-right">{Math.round(engagement)}%</div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {isOffline && (
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2 text-orange-800">
              <AlertCircle className="w-5 h-5" />
              <span>Some analytics features are limited in offline mode. Data will sync when connection is restored.</span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}