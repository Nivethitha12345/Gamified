import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { 
  MessageCircle, 
  Send, 
  X, 
  Bot, 
  User, 
  Code,
  Lightbulb,
  BookOpen,
  Minimize2,
  Maximize2,
  RotateCcw,
  Zap,
  Bug,
  HelpCircle,
  Cpu
} from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  language?: string;
  codeExample?: string;
}

interface CodeChatbotProps {
  isOpen: boolean;
  onToggle: () => void;
  userData: {
    name: string;
    languages: {
      [key: string]: {
        level: number;
        progress: number;
        problemsSolved: number;
      };
    };
  };
}

// Enhanced responses for coding-related queries
const codingResponses: Record<string, { pattern: RegExp; responses: string[]; language?: string; hasCode?: boolean }[]> = {
  python: [
    {
      pattern: /python|py|snake/i,
      responses: [
        "Python is awesome! 🐍 What would you like to know about Python? I can help with syntax, data structures, algorithms, or debugging.",
        "Great choice with Python! It's perfect for beginners and powerful for experts. What Python concept are you working on?",
        "Python question? I'm here to help! Whether it's about variables, functions, classes, or advanced topics - just ask!"
      ],
      language: 'python'
    },
    {
      pattern: /list|array|data structure/i,
      responses: [
        "Python lists are versatile! Here's a quick example:\n```python\nmy_list = [1, 2, 3]\nmy_list.append(4)  # Add element\nprint(my_list[0])  # Access first element\n```\nWhat specific list operation do you need help with?",
        "Lists in Python can hold any data type and are mutable. Need help with list comprehensions, slicing, or specific methods?",
        "Python data structures are powerful! Lists, tuples, dictionaries, sets - which one are you curious about?"
      ],
      language: 'python',
      hasCode: true
    },
    {
      pattern: /function|def|method/i,
      responses: [
        "Functions are building blocks of Python! Here's the basic syntax:\n```python\ndef my_function(parameter):\n    # Your code here\n    return result\n```\nWhat kind of function are you trying to create?",
        "Python functions help organize your code. Need help with parameters, return values, or advanced topics like decorators?"
      ],
      language: 'python',
      hasCode: true
    }
  ],
  javascript: [
    {
      pattern: /javascript|js|node/i,
      responses: [
        "JavaScript powers the web! ⚡ Whether it's frontend, backend, or full-stack development, I'm here to help. What's your question?",
        "JS is everywhere! From browsers to servers with Node.js. What JavaScript concept would you like to explore?",
        "JavaScript question? Let's dive in! I can help with syntax, DOM manipulation, async programming, and more."
      ],
      language: 'javascript'
    },
    {
      pattern: /function|arrow|async|await/i,
      responses: [
        "JavaScript functions are flexible! Here are different ways to write them:\n```javascript\n// Regular function\nfunction greet(name) {\n  return `Hello, ${name}!`;\n}\n\n// Arrow function\nconst greet = (name) => `Hello, ${name}!`;\n```\nWhat type of function are you working with?",
        "Async/await makes handling promises easier:\n```javascript\nasync function fetchData() {\n  try {\n    const response = await fetch('/api/data');\n    const data = await response.json();\n    return data;\n  } catch (error) {\n    console.error('Error:', error);\n  }\n}\n```\nNeed help with async programming?"
      ],
      language: 'javascript',
      hasCode: true
    }
  ],
  java: [
    {
      pattern: /java|class|object/i,
      responses: [
        "Java is a robust, object-oriented language! ☕ Perfect for learning programming fundamentals. What Java concept interests you?",
        "Java's 'write once, run anywhere' philosophy is powerful! Need help with classes, objects, inheritance, or something else?",
        "Java question? I can help with OOP concepts, data structures, algorithms, or any Java programming challenge!"
      ],
      language: 'java'
    },
    {
      pattern: /class|constructor|method/i,
      responses: [
        "Java classes are blueprints for objects:\n```java\npublic class Student {\n  private String name;\n  \n  public Student(String name) {\n    this.name = name;\n  }\n  \n  public String getName() {\n    return name;\n  }\n}\n```\nNeed help with a specific class concept?",
        "Object-oriented programming in Java revolves around classes and objects. What specific OOP concept are you working on?"
      ],
      language: 'java',
      hasCode: true
    }
  ],
  general: [
    {
      pattern: /algorithm|sort|search|time complexity/i,
      responses: [
        "Algorithms are problem-solving recipes! 🧠 Are you looking for help with a specific algorithm like sorting, searching, or graph algorithms?",
        "Algorithm design is all about efficiency! What's the problem you're trying to solve? I can suggest approaches and analyze complexity.",
        "Great question about algorithms! Whether it's understanding Big O notation or implementing specific algorithms, I'm here to help!"
      ]
    },
    {
      pattern: /data structure|array|linked list|tree|graph/i,
      responses: [
        "Data structures organize information efficiently! 📊 Each has its strengths:\n• Arrays: Fast access by index\n• Linked Lists: Dynamic size\n• Trees: Hierarchical data\n• Graphs: Complex relationships\n\nWhich one interests you?",
        "Choosing the right data structure is crucial for efficient programs. What kind of data are you working with?",
        "Data structures are the foundation of efficient programming! Need help choosing the right one for your problem?"
      ]
    },
    {
      pattern: /debug|error|bug|fix|not working/i,
      responses: [
        "Debugging is a crucial skill! 🐛 Can you share the error message or describe what's not working as expected? I'll help you troubleshoot!",
        "Don't worry, bugs happen to everyone! The key is systematic debugging. What error are you encountering?",
        "Debugging tip: Start by reading the error message carefully, check your syntax, and trace through your logic step by step. What's the issue you're facing?"
      ]
    },
    {
      pattern: /help|stuck|don't understand|confused/i,
      responses: [
        "No worries! Learning to code can be challenging, but that's how we grow! 💪 What specific concept or problem has you stuck?",
        "It's totally normal to feel stuck sometimes! That's part of the learning process. Can you tell me what you're working on?",
        "I'm here to help you through this! 🤝 Break down the problem into smaller parts and let's tackle it step by step. What's confusing you?"
      ]
    },
    {
      pattern: /project|idea|build|create/i,
      responses: [
        "Building projects is the best way to learn! 🚀 What kind of project are you thinking about? Web app, mobile app, game, or something else?",
        "Project-based learning is amazing! Start small and gradually add features. What's your project idea?",
        "Exciting! Projects help you apply what you've learned. What technology stack are you considering for your project?"
      ]
    },
    {
      pattern: /thank you|thanks|helpful|great/i,
      responses: [
        "You're very welcome! 😊 Keep coding and never stop learning! Is there anything else you'd like to explore?",
        "Happy to help! 🌟 Remember, every expert was once a beginner. You're doing great!",
        "Glad I could assist! 💻 Feel free to ask me anything else about programming. I'm always here to help!"
      ]
    },
    {
      pattern: /who are you|what are you|bot|ai/i,
      responses: [
        "I'm CodeBot, your friendly programming companion! 🤖 I'm here 24/7 to help you with coding questions, debugging, algorithm explanations, and learning new programming concepts. What would you like to code today?",
        "Hi! I'm CodeBot, an AI assistant specialized in programming and computer science! 💻 I love helping students learn to code, solve problems, and build amazing projects. How can I assist your coding journey?",
        "I'm CodeBot! 🚀 Think of me as your personal coding mentor who never gets tired of answering questions. Whether you're debugging, learning new concepts, or building projects, I'm here to help!"
      ]
    }
  ]
};

const getLanguageIcon = (language?: string) => {
  switch (language) {
    case 'python': return '🐍';
    case 'javascript': return '⚡';
    case 'java': return '☕';
    case 'cpp': return '⚙️';
    case 'react': return '⚛️';
    default: return '💻';
  }
};

export function CodeChatbot({ isOpen, onToggle, userData }: CodeChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: `Hi ${userData.name.split(' ')[0]}! I'm CodeBot, your programming companion! 🤖💻\n\nI'm here to help you with:\n• Coding questions in Python, JavaScript, Java, C++\n• Algorithm and data structure concepts\n• Debugging and troubleshooting\n• Project ideas and implementation\n• Learning new programming concepts\n\nWhat would you like to code today?`,
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getCodeBotResponse = (userMessage: string): { text: string; language?: string; codeExample?: string } => {
    const message = userMessage.toLowerCase();
    
    // Check each category for matches
    for (const [category, patterns] of Object.entries(codingResponses)) {
      for (const { pattern, responses, language, hasCode } of patterns) {
        if (pattern.test(message)) {
          const randomResponse = responses[Math.floor(Math.random() * responses.length)];
          return { 
            text: randomResponse, 
            language,
            codeExample: hasCode ? randomResponse : undefined
          };
        }
      }
    }

    // Default responses for unmatched queries
    const defaultResponses = [
      "That's an interesting coding question! 🤔 Could you provide more details about what you're trying to accomplish? I can help with specific programming languages, algorithms, or debugging.",
      "I'd love to help you with that! 💡 Can you tell me which programming language you're using or what specific concept you're working on?",
      "Great question! 🚀 To give you the best help, could you share more context? Are you working on a specific problem, learning a new concept, or debugging code?",
      "I'm here to help with all things programming! 💻 Whether it's Python, JavaScript, Java, algorithms, or debugging - just let me know what you need assistance with!"
    ];
    
    return { text: defaultResponses[Math.floor(Math.random() * defaultResponses.length)] };
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate thinking time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const response = getCodeBotResponse(userMessage.text);
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: response.text,
      sender: 'bot',
      timestamp: new Date(),
      language: response.language,
      codeExample: response.codeExample
    };

    setIsTyping(false);
    setMessages(prev => [...prev, botMessage]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: '1',
        text: `Hi ${userData.name.split(' ')[0]}! I'm CodeBot, your programming companion! 🤖💻\n\nI'm here to help you with:\n• Coding questions in Python, JavaScript, Java, C++\n• Algorithm and data structure concepts\n• Debugging and troubleshooting\n• Project ideas and implementation\n• Learning new programming concepts\n\nWhat would you like to code today?`,
        sender: 'bot',
        timestamp: new Date()
      }
    ]);
  };

  if (!isOpen) {
    return (
      <Button
        onClick={onToggle}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all duration-300 z-50"
        size="icon"
      >
        <MessageCircle className="w-6 h-6 text-white" />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
      </Button>
    );
  }

  return (
    <Card className={`fixed bottom-6 right-6 w-96 bg-white shadow-2xl border-0 z-50 transition-all duration-300 ${
      isMinimized ? 'h-16' : 'h-[600px]'
    }`}>
      <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-t-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <CardTitle className="text-lg">CodeBot</CardTitle>
              <p className="text-xs text-blue-100">Your Programming Companion</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMinimized(!isMinimized)}
              className="text-white hover:bg-white/20 w-8 h-8"
            >
              {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={clearChat}
              className="text-white hover:bg-white/20 w-8 h-8"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              className="text-white hover:bg-white/20 w-8 h-8"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      {!isMinimized && (
        <CardContent className="p-0 flex flex-col h-[calc(100%-80px)]">
          {/* Messages Area */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-lg ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white ml-4'
                        : 'bg-gray-100 text-gray-800 mr-4'
                    }`}
                  >
                    {message.sender === 'bot' && (
                      <div className="flex items-center space-x-2 mb-2">
                        <Bot className="w-4 h-4 text-blue-600" />
                        <span className="text-xs font-medium text-blue-600">CodeBot</span>
                        {message.language && (
                          <Badge variant="secondary" className="text-xs flex items-center space-x-1">
                            <span>{getLanguageIcon(message.language)}</span>
                            <span className="capitalize">{message.language}</span>
                          </Badge>
                        )}
                      </div>
                    )}
                    {message.sender === 'user' && (
                      <div className="flex items-center space-x-2 mb-2 justify-end">
                        <span className="text-xs font-medium text-blue-100">You</span>
                        <User className="w-4 h-4 text-blue-100" />
                      </div>
                    )}
                    <div className="text-sm leading-relaxed whitespace-pre-wrap">
                      {message.text}
                    </div>
                    <p className="text-xs mt-2 opacity-70">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-800 mr-4 p-3 rounded-lg max-w-[85%]">
                    <div className="flex items-center space-x-2 mb-2">
                      <Bot className="w-4 h-4 text-blue-600" />
                      <span className="text-xs font-medium text-blue-600">CodeBot</span>
                    </div>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <Input
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about code, algorithms, debugging..."
                className="flex-1"
                disabled={isTyping}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputText.trim() || isTyping}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="mt-2 flex flex-wrap gap-1">
              {['Python basics', 'Debug my code', 'Algorithm help', 'Project ideas'].map((suggestion, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="text-xs"
                  onClick={() => setInputText(suggestion)}
                >
                  {suggestion}
                </Button>
              ))}
            </div>
            
            <div className="mt-2 flex items-center justify-center space-x-4 text-xs text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Code className="w-3 h-3" />
                <span>Code Help</span>
              </div>
              <div className="flex items-center space-x-1">
                <Bug className="w-3 h-3" />
                <span>Debugging</span>
              </div>
              <div className="flex items-center space-x-1">
                <Lightbulb className="w-3 h-3" />
                <span>Learning</span>
              </div>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
}