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
  Lightbulb,
  Calculator,
  Atom,
  Zap,
  FlaskConical,
  Minimize2,
  Maximize2,
  RotateCcw
} from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'luna';
  timestamp: Date;
  subject?: string;
}

interface LunaChatbotProps {
  language: string;
  isOffline: boolean;
  isOpen: boolean;
  onToggle: () => void;
}

// Predefined responses for different subjects and common questions
const lunaResponses: Record<string, { pattern: RegExp; responses: string[]; subject?: string }[]> = {
  math: [
    {
      pattern: /algebra|equation|solve|variable|x/i,
      responses: [
        "Let me help you with algebra! Remember, what you do to one side of an equation, you must do to the other side. Would you like me to walk through a specific problem?",
        "Algebra is like solving puzzles! The key is to isolate the variable step by step. What specific equation are you working on?",
        "Great question about algebra! Think of equations as balanced scales - we need to keep both sides equal. Share your problem and I'll guide you!"
      ],
      subject: 'Mathematics'
    },
    {
      pattern: /fraction|divide|multiply|decimal/i,
      responses: [
        "Fractions can be tricky! Remember: to multiply fractions, multiply the tops and bottoms. To divide, multiply by the reciprocal. What's your specific question?",
        "Think of fractions as parts of a whole! When adding fractions, you need a common denominator. What problem are you working on?",
        "Fractions are everywhere in real life! Like pizza slices or time on a clock. What fraction concept would you like help with?"
      ],
      subject: 'Mathematics'
    },
    {
      pattern: /geometry|triangle|circle|area|perimeter/i,
      responses: [
        "Geometry is about shapes and space! For area, we're finding the inside space. For perimeter, we're measuring the border. What shape are you working with?",
        "I love geometry questions! Remember: triangles have 180° total, circles have 360°, and rectangles have 4 right angles. What's your specific question?",
        "Geometry connects math to the real world! Think about the shapes around you. What geometric concept can I help explain?"
      ],
      subject: 'Mathematics'
    }
  ],
  science: [
    {
      pattern: /ecosystem|food chain|producer|consumer|decomposer/i,
      responses: [
        "Ecosystems are amazing! Think of them like nature's neighborhoods. Producers make food (plants), consumers eat (animals), and decomposers clean up (bacteria, fungi). What part interests you most?",
        "Great ecosystem question! Remember: energy flows in one direction (sun → plants → animals) but matter cycles (water, carbon, nitrogen). What would you like to explore?",
        "Ecosystems are all connected! Every living thing has a role. Producers capture sunlight, primary consumers eat plants, secondary consumers eat other animals. What's your specific question?"
      ],
      subject: 'Science'
    },
    {
      pattern: /human body|organs|system|heart|brain|lungs/i,
      responses: [
        "The human body is incredible! Each system works together - circulatory, respiratory, nervous, digestive, and more. Which system are you curious about?",
        "Our bodies are like amazing machines! The heart pumps blood, lungs exchange gases, the brain controls everything. What specific part would you like to understand better?",
        "Body systems work as a team! Your heart beats about 100,000 times per day, your lungs take 20,000 breaths, and your brain uses 20% of your energy. What fascinates you most?"
      ],
      subject: 'Science'
    }
  ],
  physics: [
    {
      pattern: /force|motion|newton|gravity|acceleration/i,
      responses: [
        "Forces are pushes and pulls that change motion! Newton's laws help us understand: objects at rest stay at rest, F=ma, and every action has an equal and opposite reaction. What force concept interests you?",
        "Motion and forces are everywhere! When you walk, you push against the ground and it pushes back. When you drop something, gravity pulls it down. What specific question do you have?",
        "Think of forces like invisible hands! Gravity pulls things down, friction slows things down, and applied forces speed things up or change direction. What would you like to explore?"
      ],
      subject: 'Physics'
    },
    {
      pattern: /energy|kinetic|potential|conservation/i,
      responses: [
        "Energy is the ability to do work! Kinetic energy is energy of motion, potential energy is stored energy. They can transform from one to another! What energy concept puzzles you?",
        "Energy never disappears - it just changes form! A ball at the top of a hill has potential energy. When it rolls down, that becomes kinetic energy. What's your question?",
        "Energy is everywhere! In food (chemical), in moving objects (kinetic), in height (gravitational potential), in stretched springs (elastic potential). What type interests you most?"
      ],
      subject: 'Physics'
    }
  ],
  chemistry: [
    {
      pattern: /element|atom|molecule|periodic table/i,
      responses: [
        "Atoms are the building blocks of everything! Each element has a unique number of protons. When atoms join together, they form molecules. What element or molecule interests you?",
        "The periodic table is like a roadmap of elements! Elements in the same column have similar properties. Hydrogen is the simplest with just 1 proton. What would you like to know more about?",
        "Chemistry is all about how atoms connect! Atoms share or transfer electrons to form bonds and create new substances. What chemical concept can I help with?"
      ],
      subject: 'Chemistry'
    },
    {
      pattern: /reaction|chemical change|physical change/i,
      responses: [
        "Chemical reactions are amazing transformations! Atoms rearrange to form new substances with different properties. Physical changes just change appearance or state. What's your question?",
        "Think of chemical reactions like recipes! Ingredients (reactants) combine in specific ways to make something new (products). What reaction are you curious about?",
        "Chemical changes make new substances (like burning wood → ash + gases), while physical changes don't (like melting ice → water). What example interests you?"
      ],
      subject: 'Chemistry'
    }
  ],
  general: [
    {
      pattern: /help|stuck|don't understand|confused/i,
      responses: [
        "I'm here to help you learn! Don't worry about being confused - that's how learning happens. Can you tell me what specific topic or problem you're working on?",
        "It's totally normal to feel stuck sometimes! Let's break it down step by step. What subject are you studying, and where exactly did you get confused?",
        "Every great scientist started by asking questions! I'm here to guide you through any concept. What's the specific topic that's puzzling you?"
      ]
    },
    {
      pattern: /thank you|thanks|great|awesome|helpful/i,
      responses: [
        "You're so welcome! I love helping curious minds like yours. Keep asking questions - that's how we discover amazing things!",
        "I'm thrilled I could help! Remember, every question you ask makes you a better learner. What else would you like to explore?",
        "That makes me so happy! Learning should be fun and exciting. Don't hesitate to ask me anything else you're wondering about!"
      ]
    },
    {
      pattern: /who are you|what are you|luna/i,
      responses: [
        "I'm Luna, your friendly learning companion! 🌙 I'm here 24/7 to help you understand STEM concepts, solve problems, and satisfy your curiosity. What would you like to learn about?",
        "Hi! I'm Luna, and I absolutely love helping students discover the wonders of science, math, physics, and chemistry! Think of me as your personal tutor who never gets tired of questions. What's on your mind?",
        "I'm Luna! 🌙 My mission is to make STEM subjects exciting and understandable for every student. I believe every question is important and every 'aha!' moment is a victory. How can I help you today?"
      ]
    }
  ]
};

const getSubjectIcon = (subject?: string) => {
  switch (subject) {
    case 'Mathematics': return Calculator;
    case 'Science': return Atom;
    case 'Physics': return Zap;
    case 'Chemistry': return FlaskConical;
    default: return Lightbulb;
  }
};

export function LunaChatbot({ language, isOffline, isOpen, onToggle }: LunaChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi there! I'm Luna, your friendly STEM learning companion! 🌙 I'm here to help you understand math, science, physics, and chemistry. What would you like to learn about today?",
      sender: 'luna',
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

  const getLunaResponse = (userMessage: string): { text: string; subject?: string } => {
    const message = userMessage.toLowerCase();
    
    // Check each subject category
    for (const [subject, patterns] of Object.entries(lunaResponses)) {
      for (const { pattern, responses, subject: subjectName } of patterns) {
        if (pattern.test(message)) {
          const randomResponse = responses[Math.floor(Math.random() * responses.length)];
          return { text: randomResponse, subject: subjectName };
        }
      }
    }

    // Default responses for unmatched queries
    const defaultResponses = [
      "That's an interesting question! While I specialize in STEM subjects, I'd love to help you explore math, science, physics, or chemistry concepts. What specific topic are you working on?",
      "I'm here to help with STEM learning! Could you tell me more about what subject you're studying? I can assist with math problems, science concepts, physics principles, or chemistry reactions.",
      "Great question! I'm designed to help with academic subjects like mathematics, science, physics, and chemistry. What specific concept or problem would you like help with?",
      "I love curious minds! My expertise is in STEM subjects. Whether it's solving equations, understanding scientific processes, or exploring how things work, I'm here to help. What's your question about?"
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

    const response = getLunaResponse(userMessage.text);
    const lunaMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: response.text,
      sender: 'luna',
      timestamp: new Date(),
      subject: response.subject
    };

    setIsTyping(false);
    setMessages(prev => [...prev, lunaMessage]);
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
        text: "Hi there! I'm Luna, your friendly STEM learning companion! 🌙 I'm here to help you understand math, science, physics, and chemistry. What would you like to learn about today?",
        sender: 'luna',
        timestamp: new Date()
      }
    ]);
  };

  if (!isOpen) {
    return (
      <Button
        onClick={onToggle}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all duration-300 z-50"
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
      <CardHeader className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-4 rounded-t-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <CardTitle className="text-lg">Luna</CardTitle>
              <p className="text-xs text-purple-100">Your STEM Learning Companion</p>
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
              {messages.map((message) => {
                const SubjectIcon = getSubjectIcon(message.subject);
                return (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-lg ${
                        message.sender === 'user'
                          ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white ml-4'
                          : 'bg-gray-100 text-gray-800 mr-4'
                      }`}
                    >
                      {message.sender === 'luna' && (
                        <div className="flex items-center space-x-2 mb-2">
                          <Bot className="w-4 h-4 text-purple-600" />
                          <span className="text-xs font-medium text-purple-600">Luna</span>
                          {message.subject && (
                            <Badge variant="secondary" className="text-xs flex items-center space-x-1">
                              <SubjectIcon className="w-3 h-3" />
                              <span>{message.subject}</span>
                            </Badge>
                          )}
                        </div>
                      )}
                      {message.sender === 'user' && (
                        <div className="flex items-center space-x-2 mb-2 justify-end">
                          <span className="text-xs font-medium text-indigo-100">You</span>
                          <User className="w-4 h-4 text-indigo-100" />
                        </div>
                      )}
                      <p className="text-sm leading-relaxed">{message.text}</p>
                      <p className="text-xs mt-2 opacity-70">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                );
              })}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-800 mr-4 p-3 rounded-lg max-w-[80%]">
                    <div className="flex items-center space-x-2 mb-2">
                      <Bot className="w-4 h-4 text-purple-600" />
                      <span className="text-xs font-medium text-purple-600">Luna</span>
                    </div>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="p-4 border-t border-gray-200">
            {isOffline && (
              <div className="mb-3 p-2 bg-orange-50 border border-orange-200 rounded-lg">
                <p className="text-xs text-orange-800">Limited offline mode - basic responses only</p>
              </div>
            )}
            
            <div className="flex space-x-2">
              <Input
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about math, science, physics, or chemistry..."
                className="flex-1"
                disabled={isTyping}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputText.trim() || isTyping}
                className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="mt-2 flex flex-wrap gap-1">
              {['Help with algebra', 'Explain ecosystems', 'Forces and motion', 'Chemical reactions'].map((suggestion, index) => (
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
          </div>
        </CardContent>
      )}
    </Card>
  );
}