import React, { useState, useEffect } from 'react';
import { authAPI } from './api/auth';
import { progressAPI } from './api/progress';
import { Dashboard } from './components/Dashboard';
import { ExploreCourses } from './components/ExploreCourses';
import { CodingPlayground } from './components/CodingPlayground';
import { Challenges } from './components/Challenges';
import { Leaderboard } from './components/Leaderboard';
import { Profile } from './components/Profile';
import { CodeChatbot } from './components/CodeChatbot';
import { AdventureSystem } from './components/AdventureSystem';
import { CompetitiveSystem } from './components/CompetitiveSystem';
import { MentorshipSystem } from './components/MentorshipSystem';
import { FeedbackSystem, useFeedback } from './components/FeedbackSystem';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { 
  Code, 
  BookOpen, 
  Play, 
  Trophy, 
  Target, 
  User, 
  Star, 
  Flame,
  Settings,
  Map,
  Scroll,
  Swords,
  Users,
  LogOut
} from 'lucide-react';
import kingstonLogo from 'figma:asset/61ff922e0218bc2addf4a723582a5c98dc3ad31b.png';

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
  lastActiveDate: string;
}

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);

  const feedback = useFeedback();

  const [loginForm, setLoginForm] = useState({
    username: '',
    password: '',
    department: '',
    year: ''
  });

  // Update streak based on activity
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const lastActive = userData?.lastActiveDate;
    
    if (lastActive !== today) {
      const lastActiveDate = new Date(lastActive);
      const todayDate = new Date(today);
      const diffTime = todayDate.getTime() - lastActiveDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        // Continue streak
        setUserData(prev => ({
          ...prev,
          currentStreak: prev.currentStreak + 1,
          longestStreak: Math.max(prev.longestStreak, prev.currentStreak + 1),
          lastActiveDate: today
        }));
      } else if (diffDays > 1) {
        // Break streak
        setUserData(prev => ({
          ...prev,
          currentStreak: 1,
          lastActiveDate: today
        }));
      }
    }
  }, [userData?.lastActiveDate]);

  const updateUserProgress = async (points: number, language?: string, challengeId?: string) => {
    // Save to backend if user solved a challenge
    if (challengeId) {
      try {
        await progressAPI.saveProgress({
          challengeId,
          completed: true,
          score: points
        });
      } catch (error) {
        console.error('Failed to save progress:', error);
      }
    }

    setUserData(prev => {
      const newTotalPoints = prev.totalPoints + points;
      const newLevel = Math.floor(newTotalPoints / 200) + 1;
      const leveledUp = newLevel > prev.level;
      
      // Trigger feedback animations
      if (points > 0) {
        feedback.xpGain(points);
      }
      
      if (leveledUp) {
        setTimeout(() => feedback.levelUp(newLevel), 1000);
      }
      
      // Check for achievements
      const newProblemsSolved = prev.problemsSolved + 1;
      if (newProblemsSolved === 10) {
        setTimeout(() => feedback.achievementUnlocked('Problem Solver'), 2000);
      }
      if (newProblemsSolved === 50) {
        setTimeout(() => feedback.achievementUnlocked('Code Warrior'), 2000);
      }
      if (newProblemsSolved === 100) {
        setTimeout(() => feedback.achievementUnlocked('Century Club'), 2000);
      }
      
      return {
        ...prev,
        totalPoints: newTotalPoints,
        level: newLevel,
        problemsSolved: newProblemsSolved,
        languages: language ? {
          ...prev.languages,
          [language]: {
            ...prev.languages[language],
            problemsSolved: (prev.languages[language]?.problemsSolved || 0) + 1,
            progress: Math.min(100, (prev.languages[language]?.progress || 0) + 2)
          }
        } : prev.languages
      };
    });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Call your backend API instead of using mock data
      const response = await authAPI.login({
        username: loginForm.username,
        password: loginForm.password,
        department: loginForm.department,
        year: loginForm.year
      });
      
      // Store the token
      localStorage.setItem('token', response.token);
      
      // Set user data from API response
      setUserData({
        id: response.user.id,
        name: response.user.username,
        email: response.user.email,
        year: response.user.year,
        department: response.user.department,
        avatar: response.user.username.split(' ').map(n => n[0]).join(''),
        level: 1,
        totalPoints: 0,
        currentStreak: 0,
        longestStreak: 0,
        problemsSolved: 0,
        challengesCompleted: 0,
        badges: [],
        languages: {
          python: { level: 1, progress: 0, problemsSolved: 0 },
          javascript: { level: 1, progress: 0, problemsSolved: 0 }
        },
        dailyGoal: 3,
        weeklyGoal: 20,
        monthlyGoal: 80,
        lastActiveDate: new Date().toISOString().split('T')[0]
      });
      
      setIsLoggedIn(true);
    } catch (error) {
      console.error('Login error:', error);
      alert('Login failed. Please check your credentials.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token'); // Clear the stored token
    setIsLoggedIn(false);
    setUserData(null);
    setLoginForm({
      username: '',
      password: '',
      department: '',
      year: ''
    });
  };

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Code },
    { id: 'adventure', label: 'Adventure', icon: Map },
    { id: 'compete', label: 'Compete', icon: Swords },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'explore', label: 'Explore', icon: BookOpen },
    { id: 'playground', label: 'Playground', icon: Play },
    { id: 'challenges', label: 'Challenges', icon: Target },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
          <div className="flex items-center justify-center mb-8">
            <img 
              src={kingstonLogo} 
              alt="Kingston Engineering College" 
              className="w-16 h-16 object-contain"
            />
          </div>
          <h2 className="text-2xl font-bold text-center mb-6">Login to CodeQuest</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Username</label>
              <input
                type="text"
                className="w-full p-2 border rounded"
                value={loginForm.username}
                onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input
                type="password"
                className="w-full p-2 border rounded"
                value={loginForm.password}
                onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Department</label>
              <select
                className="w-full p-2 border rounded"
                value={loginForm.department}
                onChange={(e) => setLoginForm({...loginForm, department: e.target.value})}
                required
              >
                <option value="">Select Department</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Electronics">Electronics</option>
                <option value="Mechanical">Mechanical</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Year</label>
              <select
                className="w-full p-2 border rounded"
                value={loginForm.year}
                onChange={(e) => setLoginForm({...loginForm, year: e.target.value})}
                required
              >
                <option value="">Select Year</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-border/50 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <img 
                  src={kingstonLogo} 
                  alt="Kingston Engineering College" 
                  className="w-10 h-10 object-contain"
                />
                <div className="hidden sm:block">
                  <h1 className="text-lg font-semibold text-gray-900">Kingston Engineering College</h1>
                  <p className="text-sm text-gray-500">Department of Computer Science</p>
                </div>
              </div>
              <div className="hidden md:block w-px h-8 bg-gray-300"></div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Code className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">CodeQuest</h2>
                  <p className="text-xs text-gray-500">Learning Platform</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* User Stats */}
              <div className="hidden md:flex items-center space-x-6 text-sm">
                <div className="flex items-center space-x-1">
                  <Trophy className="w-4 h-4 text-yellow-500" />
                  <span>Level {userData?.level}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-blue-500" />
                  <span>{userData?.totalPoints.toLocaleString()} pts</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Flame className="w-4 h-4 text-orange-500" />
                  <span>{userData?.currentStreak} day streak</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Target className="w-4 h-4 text-green-500" />
                  <span>{userData?.problemsSolved} solved</span>
                </div>
              </div>

              {/* User Avatar and Logout */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => setCurrentView('profile')}
                    className="flex items-center space-x-2 hover:bg-gray-100 rounded-lg p-1 transition-colors"
                  >
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                      {userData?.avatar}
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-sm font-medium text-gray-900">{userData?.name}</p>
                      <p className="text-xs text-gray-500">{userData?.department}</p>
                    </div>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Logout"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 overflow-x-auto py-3">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={currentView === item.id ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setCurrentView(item.id)}
                  className="flex items-center space-x-2 whitespace-nowrap"
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'dashboard' && userData && (
          <Dashboard
            userData={userData}
            onNavigate={setCurrentView}
            onSelectLanguage={setSelectedLanguage}
            onUpdateProgress={updateUserProgress}
          />
        )}
        
        {currentView === 'adventure' && userData && (
          <AdventureSystem
            userData={userData}
            onQuestSelect={(questId) => {
              // Navigate to appropriate view based on quest
              if (questId.includes('daily')) {
                setCurrentView('challenges');
              } else {
                setCurrentView('playground');
              }
            }}
            onUpdateProgress={updateUserProgress}
          />
        )}

        {currentView === 'compete' && userData && (
          <CompetitiveSystem
            userData={userData}
            onUpdateProgress={updateUserProgress}
            onNavigateToPlayground={() => setCurrentView('playground')}
          />
        )}

        {currentView === 'community' && userData && (
          <MentorshipSystem
            userData={userData}
            onUpdateProgress={updateUserProgress}
          />
        )}
        
        {currentView === 'explore' && userData && (
          <ExploreCourses
            userData={userData}
            selectedCourse={selectedCourse}
            onSelectCourse={setSelectedCourse}
            onSelectLanguage={setSelectedLanguage}
            onNavigate={setCurrentView}
          />
        )}
        
        {currentView === 'playground' && userData && (
          <CodingPlayground
            userData={userData}
            selectedLanguage={selectedLanguage || 'python'}
            onLanguageChange={setSelectedLanguage}
            onUpdateProgress={updateUserProgress}
          />
        )}
        
        {currentView === 'challenges' && userData && (
          <Challenges
            userData={userData}
            onUpdateProgress={updateUserProgress}
            onNavigateToPlayground={() => setCurrentView('playground')}
          />
        )}
        
        {currentView === 'leaderboard' && userData && (
          <Leaderboard userData={userData} />
        )}
        
        {currentView === 'profile' && userData && (
          <div className="space-y-8">
            <Profile
              userData={userData}
              onUpdateProfile={setUserData}
            />
            <div className="flex justify-center pt-4 border-t">
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </main>

      {/* AI Chatbot */}
      <CodeChatbot
        isOpen={chatbotOpen}
        onToggle={() => setChatbotOpen(!chatbotOpen)}
        userData={userData}
      />

      {/* Feedback System */}
      <FeedbackSystem />
    </div>
  );
}