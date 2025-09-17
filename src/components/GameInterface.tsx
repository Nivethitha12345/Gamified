import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, 
  Star, 
  Clock, 
  CheckCircle, 
  XCircle,
  RotateCcw,
  Trophy,
  Target
} from 'lucide-react';

interface GameInterfaceProps {
  gameType: string;
  language: string;
  onGameComplete: (points: number) => void;
  onBack: () => void;
  isOffline: boolean;
}

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  points: number;
}

const gameData: Record<string, {
  title: string;
  description: string;
  questions: Question[];
  timeLimit: number;
}> = {
  'algebra-quest': {
    title: 'Algebra Quest',
    description: 'Solve algebraic equations to advance through the quest!',
    timeLimit: 300,
    questions: [
      {
        id: '1',
        question: 'Solve for x: 2x + 5 = 13',
        options: ['x = 3', 'x = 4', 'x = 5', 'x = 6'],
        correctAnswer: 1,
        explanation: '2x + 5 = 13, so 2x = 8, therefore x = 4',
        points: 10
      },
      {
        id: '2',
        question: 'What is the slope of the line y = 3x - 2?',
        options: ['2', '3', '-2', '5'],
        correctAnswer: 1,
        explanation: 'In the form y = mx + b, m is the slope. Here m = 3',
        points: 15
      },
      {
        id: '3',
        question: 'Factor: x² - 9',
        options: ['(x-3)(x-3)', '(x+3)(x+3)', '(x-3)(x+3)', 'Cannot be factored'],
        correctAnswer: 2,
        explanation: 'This is a difference of squares: x² - 9 = (x-3)(x+3)',
        points: 20
      }
    ]
  },
  'ecosystem-explorer': {
    title: 'Ecosystem Explorer',
    description: 'Discover the wonders of different ecosystems!',
    timeLimit: 240,
    questions: [
      {
        id: '1',
        question: 'Which of these is a primary producer in most ecosystems?',
        options: ['Lion', 'Rabbit', 'Grass', 'Snake'],
        correctAnswer: 2,
        explanation: 'Plants like grass are primary producers that make their own food through photosynthesis',
        points: 10
      },
      {
        id: '2',
        question: 'What is the role of decomposers in an ecosystem?',
        options: ['Hunt prey', 'Produce oxygen', 'Break down dead matter', 'Pollinate flowers'],
        correctAnswer: 2,
        explanation: 'Decomposers break down dead organisms and return nutrients to the soil',
        points: 15
      },
      {
        id: '3',
        question: 'Which biome has the highest biodiversity?',
        options: ['Desert', 'Tundra', 'Tropical Rainforest', 'Grassland'],
        correctAnswer: 2,
        explanation: 'Tropical rainforests have the highest biodiversity on Earth',
        points: 20
      }
    ]
  }
};

export function GameInterface({ gameType, language, onGameComplete, onBack, isOffline }: GameInterfaceProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [gameState, setGameState] = useState<'playing' | 'answered' | 'completed'>('playing');
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);

  const game = gameData[gameType] || gameData['algebra-quest'];

  useEffect(() => {
    setTimeLeft(game.timeLimit);
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameState('completed');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [game.timeLimit]);

  const handleAnswerSelect = (answerIndex: number) => {
    if (gameState !== 'playing') return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;

    const question = game.questions[currentQuestion];
    const isCorrect = selectedAnswer === question.correctAnswer;
    
    if (isCorrect) {
      setScore(prev => prev + question.points);
      setCorrectAnswers(prev => prev + 1);
    }

    setGameState('answered');
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < game.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setGameState('playing');
      setShowExplanation(false);
    } else {
      setGameState('completed');
      onGameComplete(score);
    }
  };

  const handleRestartGame = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setTimeLeft(game.timeLimit);
    setGameState('playing');
    setCorrectAnswers(0);
    setShowExplanation(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getPerformanceMessage = () => {
    const percentage = (correctAnswers / game.questions.length) * 100;
    if (percentage >= 90) return "Excellent work! You're a STEM superstar!";
    if (percentage >= 70) return "Good job! Keep practicing to improve further.";
    if (percentage >= 50) return "Nice effort! Review the concepts and try again.";
    return "Don't give up! Learning takes practice. Try again!";
  };

  if (gameState === 'completed') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
        <div className="max-w-2xl mx-auto">
          <Card className="text-center">
            <CardHeader>
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-2xl">Game Complete!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-indigo-600">{score}</div>
                  <div className="text-muted-foreground">Points Earned</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">{correctAnswers}/{game.questions.length}</div>
                  <div className="text-muted-foreground">Correct Answers</div>
                </div>
              </div>

              <div className="text-center">
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  <Star className="w-4 h-4 mr-1" />
                  {getPerformanceMessage()}
                </Badge>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button onClick={handleRestartGame} variant="outline">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Play Again
                </Button>
                <Button onClick={onBack}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const question = game.questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          
          <div className="flex items-center space-x-4">
            <Badge variant="secondary" className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{formatTime(timeLeft)}</span>
            </Badge>
            
            <Badge variant="secondary" className="flex items-center space-x-1">
              <Target className="w-4 h-4" />
              <span>{score} points</span>
            </Badge>
          </div>
        </div>

        {/* Game Info */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>{game.title}</CardTitle>
            <p className="text-muted-foreground">{game.description}</p>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <span>Question {currentQuestion + 1} of {game.questions.length}</span>
              <Progress value={((currentQuestion + 1) / game.questions.length) * 100} className="w-1/2" />
            </div>
          </CardContent>
        </Card>

        {/* Question */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">{question.question}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3">
              {question.options.map((option, index) => (
                <Button
                  key={index}
                  variant={selectedAnswer === index ? "default" : "outline"}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={gameState !== 'playing'}
                  className={`justify-start text-left h-auto p-4 ${
                    gameState === 'answered' && index === question.correctAnswer
                      ? 'bg-green-100 border-green-500 text-green-800'
                      : gameState === 'answered' && selectedAnswer === index && index !== question.correctAnswer
                      ? 'bg-red-100 border-red-500 text-red-800'
                      : ''
                  }`}
                >
                  <span className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center mr-3 text-sm">
                    {String.fromCharCode(65 + index)}
                  </span>
                  {option}
                  {gameState === 'answered' && index === question.correctAnswer && (
                    <CheckCircle className="w-5 h-5 ml-auto text-green-600" />
                  )}
                  {gameState === 'answered' && selectedAnswer === index && index !== question.correctAnswer && (
                    <XCircle className="w-5 h-5 ml-auto text-red-600" />
                  )}
                </Button>
              ))}
            </div>

            {showExplanation && (
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <h4 className="font-medium mb-2">Explanation:</h4>
                  <p className="text-sm text-muted-foreground">{question.explanation}</p>
                </CardContent>
              </Card>
            )}

            <div className="flex justify-end space-x-3">
              {gameState === 'playing' && (
                <Button
                  onClick={handleSubmitAnswer}
                  disabled={selectedAnswer === null}
                >
                  Submit Answer
                </Button>
              )}
              
              {gameState === 'answered' && (
                <Button onClick={handleNextQuestion}>
                  {currentQuestion < game.questions.length - 1 ? 'Next Question' : 'Complete Game'}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}