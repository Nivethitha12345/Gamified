import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { 
  BookOpen, 
  Search, 
  Filter, 
  Star, 
  Clock, 
  Users, 
  Play,
  CheckCircle,
  Lock,
  TrendingUp,
  Award,
  Code,
  Zap
} from 'lucide-react';

interface UserData {
  languages: {
    [key: string]: {
      level: number;
      progress: number;
      problemsSolved: number;
    };
  };
}

interface ExploreCoursesProps {
  userData: UserData;
  selectedCourse: string | null;
  onSelectCourse: (courseId: string) => void;
  onSelectLanguage: (language: string) => void;
  onNavigate: (view: string) => void;
}

const courseCategories = [
  { id: 'all', label: 'All Courses', count: 24 },
  { id: 'programming', label: 'Programming', count: 12 },
  { id: 'web-dev', label: 'Web Development', count: 8 },
  { id: 'data-science', label: 'Data Science', count: 4 },
  { id: 'algorithms', label: 'Algorithms', count: 6 },
  { id: 'mobile', label: 'Mobile Dev', count: 3 }
];

const courses = [
  {
    id: 'python-basics',
    title: 'Python Fundamentals',
    description: 'Master the basics of Python programming with hands-on exercises',
    category: 'programming',
    difficulty: 'Beginner',
    instructor: 'Dr. Sarah Chen',
    language: 'python',
    skills: ['Variables', 'Functions', 'Data Types', 'Control Flow'],
    youtubeUrl: 'https://www.youtube.com/watch?v=_uQrJ0TkZlc'
  },
  {
    id: 'javascript-advanced',
    title: 'Advanced JavaScript',
    description: 'Deep dive into modern JavaScript features and best practices',
    category: 'programming',
    difficulty: 'Advanced',
    instructor: 'Prof. Mike Johnson',
    language: 'javascript',
    skills: ['ES6+', 'Async/Await', 'Modules', 'Testing'],
    youtubeUrl: 'https://www.youtube.com/watch?v=jS4aFq5-91M'
  },
  {
    id: 'react-fundamentals',
    title: 'React Development',
    description: 'Build modern web applications with React and its ecosystem',
    category: 'web-dev',
    difficulty: 'Intermediate',
    instructor: 'Alex Rodriguez',
    language: 'react',
    skills: ['Components', 'State', 'Hooks', 'Routing'],
    youtubeUrl: 'https://www.youtube.com/watch?v=dGcsHMXbSOA' // freeCodeCamp React Course
  },
  {
    id: 'java-oop',
    title: 'Java Object-Oriented Programming',
    description: 'Learn OOP concepts and design patterns in Java',
    category: 'programming',
    difficulty: 'Intermediate',
    instructor: 'Dr. Priya Sharma',
    language: 'java',
    skills: ['Classes', 'Inheritance', 'Polymorphism', 'Interfaces'],
    youtubeUrl: 'https://www.youtube.com/watch?v=grEKMHGYyns' // Java OOP Course
  },
  {
    id: 'cpp-algorithms',
    title: 'C++ Data Structures & Algorithms',
    description: 'Master algorithms and data structures using C++',
    category: 'algorithms',
    difficulty: 'Advanced',
    instructor: 'Prof. David Kim',
    language: 'cpp',
    skills: ['Arrays', 'Trees', 'Graphs', 'Sorting'],
    youtubeUrl: 'https://www.youtube.com/watch?v=8jLOx1z8_9E' // C++ Algorithms Course
  },
  {
    id: 'web-fullstack',
    title: 'Full Stack Web Development',
    description: 'Complete web development with frontend and backend',
    category: 'web-dev',
    difficulty: 'Advanced',
    instructor: 'Team of Experts',
    language: 'javascript',
    skills: ['Frontend', 'Backend', 'Database', 'Deployment'],
    youtubeUrl: 'https://www.youtube.com/watch?v=1Rs2ND1ryYc' // Full Stack Course
  },
  {
    id: 'data-science-python',
    title: 'Data Science with Python',
    description: 'Analyze data and build machine learning models',
    category: 'data-science',
    difficulty: 'Intermediate',
    instructor: 'Dr. Emily Watson',
    language: 'python',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn'],
    youtubeUrl: 'https://www.youtube.com/watch?v=LHBE6Q9XlzI' // Data Science with Python Course
  },
  {
    id: 'mobile-flutter',
    title: 'Mobile Development with Flutter',
    description: 'Build cross-platform mobile apps with Flutter',
    category: 'mobile',
    difficulty: 'Intermediate',
    instructor: 'Prof. Lisa Chang',
    language: 'dart',
    skills: ['Widgets', 'State Management', 'Navigation', 'APIs'],
    youtubeUrl: 'https://www.youtube.com/watch?v=1gDhl4leEzA' // Flutter Development Course
  }
];

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case 'Beginner': return 'bg-green-100 text-green-800';
    case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
    case 'Advanced': return 'bg-red-100 text-red-800';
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
    case 'dart': return '🎯';
    default: return '💻';
  }
};

export function ExploreCourses({ userData, selectedCourse, onSelectCourse, onSelectLanguage, onNavigate }: ExploreCoursesProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = courses.filter(course => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const enrolledCourses = courses.filter(course => course.isEnrolled);

  const startCourse = (course: any) => {
    if (course.youtubeUrl) {
      window.open(course.youtubeUrl, '_blank');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold">Explore Courses</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Discover comprehensive programming courses designed to take your skills to the next level
        </p>
      </div>

      {/* My Learning Progress */}
      {enrolledCourses.length > 0 && (
        <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-indigo-50">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5" />
              <span>Continue Learning</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {enrolledCourses.map((course) => (
                <div key={course.id} className="bg-white p-4 rounded-lg border">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="text-2xl">{getLanguageIcon(course.language)}</div>
                    <div>
                      <h4 className="font-medium">{course.title}</h4>
                      <p className="text-sm text-muted-foreground">{course.instructor}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} />
                    <div className="text-xs text-muted-foreground">
                      {course.completedLessons}/{course.lessons} lessons completed
                    </div>
                  </div>
                  
                  <Button 
                    size="sm" 
                    className="w-full"
                    onClick={() => startCourse(course)}
                  >
                    <Play className="w-4 h-4 mr-1" />
                    Continue Learning
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search courses, skills, or instructors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {courseCategories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.label} ({category.count})
            </Button>
          ))}
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <Card key={course.id} className={`border-0 shadow-lg hover:shadow-xl transition-shadow ${course.locked ? 'opacity-75' : ''}`}>
            <CardHeader className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="text-2xl">{getLanguageIcon(course.language)}</div>
                  <Badge variant="secondary" className={getDifficultyColor(course.difficulty)}>
                    {course.difficulty}
                  </Badge>
                </div>
                {course.locked && <Lock className="w-4 h-4 text-gray-500" />}
                {course.isEnrolled && <CheckCircle className="w-4 h-4 text-green-500" />}
              </div>
              
              <div>
                <CardTitle className="text-lg mb-2">{course.title}</CardTitle>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {course.description}
                </p>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {course.isEnrolled && course.progress > 0 && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} />
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center space-x-1">
                  <Star className="w-3 h-3 text-yellow-500" />
                  <span>{course.rating} ({course.students})</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-3 h-3 text-blue-500" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <BookOpen className="w-3 h-3 text-green-500" />
                  <span>{course.lessons} lessons</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Award className="w-3 h-3 text-purple-500" />
                  <span>{course.certificate ? 'Certificate' : 'No cert'}</span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium">Skills you'll learn:</p>
                <div className="flex flex-wrap gap-1">
                  {course.skills.slice(0, 4).map((skill, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {course.skills.length > 4 && (
                    <Badge variant="outline" className="text-xs">
                      +{course.skills.length - 4} more
                    </Badge>
                  )}
                </div>
              </div>

              <div className="text-sm text-muted-foreground">
                <span>Instructor: {course.instructor}</span>
              </div>

              {course.locked ? (
                <div className="space-y-2">
                  <div className="text-sm text-red-600 font-medium">
                    🔒 {course.requirement}
                  </div>
                  <Button disabled className="w-full">
                    <Lock className="w-4 h-4 mr-1" />
                    Locked
                  </Button>
                </div>
              ) : course.isEnrolled ? (
                <Button 
                  className="w-full"
                  onClick={() => startCourse(course)}
                >
                  <Play className="w-4 h-4 mr-1" />
                  Watch Course
                </Button>
              ) : (
                <Button 
                  className="w-full"
                  onClick={() => startCourse(course)}
                >
                  <Zap className="w-4 h-4 mr-1" />
                  Start Learning
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No courses found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
}