import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Play, 
  Save, 
  Download, 
  Upload, 
  RefreshCw, 
  CheckCircle, 
  XCircle,
  Clock,
  Trophy,
  Code,
  Terminal,
  FileText,
  Lightbulb
} from 'lucide-react';

interface UserData {
  name: string;
  languages: {
    [key: string]: {
      level: number;
      progress: number;
      problemsSolved: number;
    };
  };
}

interface CodingPlaygroundProps {
  userData: UserData;
  selectedLanguage: string;
  onLanguageChange: (language: string) => void;
  onUpdateProgress: (points: number, language?: string) => void;
}

const languageTemplates: { [key: string]: string } = {
  python: `# Welcome to Python Playground!
# Try solving this problem:

def solve_problem():
    # Your code here
    pass

# Test your solution
if __name__ == "__main__":
    result = solve_problem()
    print(f"Result: {result}")`,
  
  javascript: `// Welcome to JavaScript Playground!
// Try solving this problem:

function solveProblem() {
    // Your code here
}

// Test your solution
console.log("Result:", solveProblem());`,
  
  java: `// Welcome to Java Playground!
// Try solving this problem:

public class Solution {
    public static void main(String[] args) {
        Solution solution = new Solution();
        System.out.println("Result: " + solution.solveProblem());
    }
    
    public int solveProblem() {
        // Your code here
        return 0;
    }
}`,
  
  cpp: `// Welcome to C++ Playground!
// Try solving this problem:

#include <iostream>
#include <vector>

using namespace std;

int solveProblem() {
    // Your code here
    return 0;
}

int main() {
    int result = solveProblem();
    cout << "Result: " << result << endl;
    return 0;
}`,

  react: `// Welcome to React Playground!
// Try building this component:

import React, { useState } from 'react';

function App() {
    const [count, setCount] = useState(0);
    
    return (
        <div>
            <h1>Counter: {count}</h1>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    );
}

export default App;`
};

const sampleProblems = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'Easy',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]' }
    ],
    testCases: [
      { input: '[2,7,11,15], 9', expected: '[0,1]' },
      { input: '[3,2,4], 6', expected: '[1,2]' },
      { input: '[3,3], 6', expected: '[0,1]' }
    ],
    points: 50
  },
  {
    id: 'reverse-string',
    title: 'Reverse String',
    difficulty: 'Easy',
    description: 'Write a function that reverses a string. The input string is given as an array of characters s.',
    examples: [
      { input: 's = ["h","e","l","l","o"]', output: '["o","l","l","e","h"]' },
      { input: 's = ["H","a","n","n","a","h"]', output: '["h","a","n","n","a","H"]' }
    ],
    testCases: [
      { input: '["h","e","l","l","o"]', expected: '["o","l","l","e","h"]' },
      { input: '["H","a","n","n","a","h"]', expected: '["h","a","n","n","a","H"]' }
    ],
    points: 30
  },
  {
    id: 'fibonacci',
    title: 'Fibonacci Number',
    difficulty: 'Easy',
    description: 'The Fibonacci numbers form a sequence where each number is the sum of the two preceding ones.',
    examples: [
      { input: 'n = 2', output: '1' },
      { input: 'n = 3', output: '2' },
      { input: 'n = 4', output: '3' }
    ],
    testCases: [
      { input: '2', expected: '1' },
      { input: '3', expected: '2' },
      { input: '4', expected: '3' }
    ],
    points: 40
  }
];

const languageExtensions: { [key: string]: string } = {
  python: 'py',
  javascript: 'js',
  java: 'java',
  cpp: 'cpp',
  react: 'jsx'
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

export function CodingPlayground({ userData, selectedLanguage, onLanguageChange, onUpdateProgress }: CodingPlaygroundProps) {
  const [code, setCode] = useState(languageTemplates[selectedLanguage] || '');
  const [selectedProblem, setSelectedProblem] = useState<string | null>(null);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState<any[]>([]);
  const [executionTime, setExecutionTime] = useState(0);

  useEffect(() => {
    setCode(languageTemplates[selectedLanguage] || '');
  }, [selectedLanguage]);

  const runCode = async () => {
    setIsRunning(true);
    setOutput('');
    
    const startTime = Date.now();
    
    // Simulate code execution
    setTimeout(() => {
      const endTime = Date.now();
      setExecutionTime(endTime - startTime);
      
      // Mock output based on language
      let mockOutput = '';
      switch (selectedLanguage) {
        case 'python':
          mockOutput = 'Result: Hello, World!\n>>> Code executed successfully';
          break;
        case 'javascript':
          mockOutput = 'Result: Hello, World!\n> Code executed successfully';
          break;
        case 'java':
          mockOutput = 'Result: Hello, World!\nProcess finished with exit code 0';
          break;
        case 'cpp':
          mockOutput = 'Result: Hello, World!\nProgram ended with exit code: 0';
          break;
        case 'react':
          mockOutput = 'Component rendered successfully!\n✓ No compilation errors';
          break;
        default:
          mockOutput = 'Code executed successfully!';
      }
      
      setOutput(mockOutput);
      setIsRunning(false);
    }, 1500);
  };

  const runTests = () => {
    if (!selectedProblem) return;
    
    const problem = sampleProblems.find(p => p.id === selectedProblem);
    if (!problem) return;

    setIsRunning(true);
    
    // Simulate test execution
    setTimeout(() => {
      const results = problem.testCases.map((testCase, index) => ({
        id: index,
        input: testCase.input,
        expected: testCase.expected,
        actual: testCase.expected, // Mock: assume all tests pass
        passed: Math.random() > 0.3 // 70% chance of passing
      }));
      
      setTestResults(results);
      setIsRunning(false);
      
      // Award points if all tests pass
      const allPassed = results.every(r => r.passed);
      if (allPassed) {
        // Trigger immediate feedback for perfect solution
        if ((window as any).triggerFeedback) {
          setTimeout(() => {
            (window as any).triggerFeedback({
              type: 'perfect_score',
              title: 'All Tests Passed!',
              description: 'Your solution is perfect! All test cases passed.',
              icon: CheckCircle,
              color: 'border-green-400'
            });
          }, 500);
        }
        onUpdateProgress(problem.points, selectedLanguage);
      }
    }, 2000);
  };

  const saveCode = () => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `solution.${languageExtensions[selectedLanguage]}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const loadCode = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCode(e.target?.result as string);
      };
      reader.readAsText(file);
    }
  };

  const resetCode = () => {
    setCode(languageTemplates[selectedLanguage] || '');
    setOutput('');
    setTestResults([]);
    setSelectedProblem(null);
  };

  const loadProblem = (problemId: string) => {
    setSelectedProblem(problemId);
    const problem = sampleProblems.find(p => p.id === problemId);
    if (problem) {
      setCode(languageTemplates[selectedLanguage] || '');
      setOutput('');
      setTestResults([]);
    }
  };

  const currentProblem = selectedProblem ? sampleProblems.find(p => p.id === selectedProblem) : null;
  const passedTests = testResults.filter(r => r.passed).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-3xl font-bold">Coding Playground</h2>
          <p className="text-muted-foreground">Practice and perfect your coding skills</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Select value={selectedLanguage} onValueChange={onLanguageChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue>
                <div className="flex items-center space-x-2">
                  <span>{getLanguageIcon(selectedLanguage)}</span>
                  <span className="capitalize">{selectedLanguage}</span>
                </div>
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {Object.keys(languageTemplates).map((lang) => (
                <SelectItem key={lang} value={lang}>
                  <div className="flex items-center space-x-2">
                    <span>{getLanguageIcon(lang)}</span>
                    <span className="capitalize">{lang}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Problem Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Lightbulb className="w-5 h-5" />
            <span>Practice Problems</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {sampleProblems.map((problem) => (
              <div
                key={problem.id}
                className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                  selectedProblem === problem.id ? 'border-blue-500 bg-blue-50' : 'border-border hover:border-blue-300'
                }`}
                onClick={() => loadProblem(problem.id)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{problem.title}</h4>
                  <Badge variant="secondary" className={getDifficultyColor(problem.difficulty)}>
                    {problem.difficulty}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {problem.description}
                </p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-1">
                    <Trophy className="w-3 h-3 text-yellow-500" />
                    <span>{problem.points} pts</span>
                  </div>
                  {selectedProblem === problem.id && (
                    <Badge variant="default" className="text-xs">Selected</Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Problem Details */}
      {currentProblem && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{currentProblem.title}</span>
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className={getDifficultyColor(currentProblem.difficulty)}>
                  {currentProblem.difficulty}
                </Badge>
                <Badge variant="outline">{currentProblem.points} points</Badge>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p>{currentProblem.description}</p>
              
              <div>
                <h4 className="font-medium mb-2">Examples:</h4>
                <div className="space-y-2">
                  {currentProblem.examples.map((example, index) => (
                    <div key={index} className="bg-gray-50 p-3 rounded">
                      <div><strong>Input:</strong> {example.input}</div>
                      <div><strong>Output:</strong> {example.output}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Code Editor and Output */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Code Editor */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Code className="w-5 h-5" />
                <span>Code Editor</span>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" onClick={resetCode}>
                  <RefreshCw className="w-4 h-4 mr-1" />
                  Reset
                </Button>
                <Button variant="outline" size="sm" onClick={saveCode}>
                  <Download className="w-4 h-4 mr-1" />
                  Save
                </Button>
                <div className="relative">
                  <input
                    type="file"
                    accept=".py,.js,.java,.cpp,.jsx"
                    onChange={loadCode}
                    className="hidden"
                    id="file-upload"
                  />
                  <Button variant="outline" size="sm" onClick={() => document.getElementById('file-upload')?.click()}>
                    <Upload className="w-4 h-4 mr-1" />
                    Load
                  </Button>
                </div>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="min-h-[400px] font-mono text-sm"
              placeholder="Start coding here..."
            />
            
            <div className="flex items-center space-x-3 mt-4">
              <Button onClick={runCode} disabled={isRunning}>
                <Play className="w-4 h-4 mr-1" />
                {isRunning ? 'Running...' : 'Run Code'}
              </Button>
              
              {currentProblem && (
                <Button variant="outline" onClick={runTests} disabled={isRunning}>
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Run Tests
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Output and Tests */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Terminal className="w-5 h-5" />
              <span>Output & Results</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="output" className="space-y-4">
              <TabsList>
                <TabsTrigger value="output">Console Output</TabsTrigger>
                <TabsTrigger value="tests" disabled={!currentProblem}>
                  Test Results {testResults.length > 0 && `(${passedTests}/${testResults.length})`}
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="output" className="space-y-4">
                <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-sm min-h-[300px] overflow-auto">
                  {isRunning ? (
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-green-400"></div>
                      <span>Executing code...</span>
                    </div>
                  ) : output ? (
                    <pre className="whitespace-pre-wrap">{output}</pre>
                  ) : (
                    <span className="text-gray-500">Run your code to see output here</span>
                  )}
                </div>
                
                {executionTime > 0 && (
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>Execution time: {executionTime}ms</span>
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="tests" className="space-y-4">
                {testResults.length > 0 ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Test Results</span>
                      <Badge variant={passedTests === testResults.length ? "default" : "destructive"}>
                        {passedTests}/{testResults.length} Passed
                      </Badge>
                    </div>
                    
                    {testResults.map((result) => (
                      <div
                        key={result.id}
                        className={`p-3 rounded border ${
                          result.passed ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                        }`}
                      >
                        <div className="flex items-center space-x-2 mb-2">
                          {result.passed ? (
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-600" />
                          )}
                          <span className="font-medium">Test Case {result.id + 1}</span>
                        </div>
                        <div className="text-sm space-y-1">
                          <div><strong>Input:</strong> {result.input}</div>
                          <div><strong>Expected:</strong> {result.expected}</div>
                          <div><strong>Actual:</strong> {result.actual}</div>
                        </div>
                      </div>
                    ))}
                    
                    {passedTests === testResults.length && (
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-center">
                        <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                        <p className="font-medium text-green-800">Congratulations!</p>
                        <p className="text-sm text-green-600">All tests passed! You earned {currentProblem?.points} points.</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center text-muted-foreground py-8">
                    <FileText className="w-8 h-8 mx-auto mb-2" />
                    <p>Run tests to see results here</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}