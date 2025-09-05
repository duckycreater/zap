import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Zap, Send, Bot, User as UserIcon, Lightbulb, Target, TrendingUp } from 'lucide-react';
import { User, Pitch } from '../types';
import { hasEnoughTokens, AI_TOKEN_COSTS } from '../utils/subscription';

interface AICoachingModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  pitch?: Pitch;
  onUseTokens: (action: string, tokensUsed: number) => void;
}

interface CoachingMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

const AICoachingModal: React.FC<AICoachingModalProps> = ({ 
  isOpen, 
  onClose, 
  user, 
  pitch, 
  onUseTokens 
}) => {
  const [messages, setMessages] = useState<CoachingMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const coachingTopics = [
    {
      id: 'pitch_improvement',
      title: 'Pitch Improvement',
      icon: <Target className="h-5 w-5" />,
      description: 'Get specific feedback on your pitch',
      cost: AI_TOKEN_COSTS.ai_coaching
    },
    {
      id: 'market_strategy',
      title: 'Market Strategy',
      icon: <TrendingUp className="h-5 w-5" />,
      description: 'Develop your go-to-market strategy',
      cost: AI_TOKEN_COSTS.market_insights
    },
    {
      id: 'business_model',
      title: 'Business Model',
      icon: <Lightbulb className="h-5 w-5" />,
      description: 'Refine your business model',
      cost: AI_TOKEN_COSTS.ai_coaching
    }
  ];

  const generateAIResponse = async (userMessage: string, topic?: string) => {
    setIsLoading(true);
    
    // Simulate AI response based on topic and pitch context
    let response = '';
    
    if (topic === 'pitch_improvement' && pitch) {
      response = `Based on your pitch "${pitch.title}", here are key improvement areas:

1. **Problem Statement**: Make the problem more specific and quantifiable. Instead of general statements, use concrete examples and statistics.

2. **Solution Clarity**: Your solution needs clearer differentiation. What makes your approach unique compared to existing solutions?

3. **Market Size**: Provide more detailed market analysis. Who exactly is your target customer and how large is this market?

4. **Revenue Model**: Be more specific about how you'll make money. What's your pricing strategy and customer acquisition plan?

Would you like me to dive deeper into any of these areas?`;
    } else if (topic === 'market_strategy') {
      response = `Let's develop a comprehensive market strategy:

1. **Target Market Segmentation**: 
   - Primary: Early adopters who are tech-savvy
   - Secondary: Mainstream users seeking convenience
   - Tertiary: Enterprise customers needing scalability

2. **Go-to-Market Approach**:
   - Phase 1: Beta testing with 100 users
   - Phase 2: Soft launch in select markets
   - Phase 3: Full market expansion

3. **Marketing Channels**:
   - Digital marketing (social media, content marketing)
   - Partnership channels
   - Direct sales for enterprise

What specific market challenges are you facing?`;
    } else {
      response = `I'm here to help you improve your entrepreneurial skills! I can assist with:

• Pitch refinement and storytelling
• Business model development
• Market analysis and strategy
• Financial planning and projections
• Competitive positioning
• Customer validation techniques

What specific area would you like to focus on today?`;
    }

    setTimeout(() => {
      const aiMessage: CoachingMessage = {
        id: Date.now().toString(),
        type: 'ai',
        content: response,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || !hasEnoughTokens(user, 'ai_coaching')) return;

    const userMessage: CoachingMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');

    // Use tokens
    onUseTokens('ai_coaching', AI_TOKEN_COSTS.ai_coaching);

    await generateAIResponse(inputMessage, selectedTopic);
  };

  const handleTopicSelect = async (topic: any) => {
    if (!hasEnoughTokens(user, 'ai_coaching')) return;

    setSelectedTopic(topic.id);
    
    const userMessage: CoachingMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: `I'd like help with ${topic.title.toLowerCase()}`,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    onUseTokens('ai_coaching', topic.cost);

    await generateAIResponse(`Help with ${topic.title}`, topic.id);
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-3xl w-full max-w-4xl h-[80vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-duolingo-gray-200">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-duolingo-blue to-duolingo-blue-dark p-3 rounded-xl">
              <Bot className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-duolingo-gray-800">AI Business Coach</h3>
              <p className="text-sm text-duolingo-gray-600">
                Get personalized advice for your business
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1 bg-duolingo-blue/10 px-3 py-1 rounded-full">
              <Zap className="h-4 w-4 text-duolingo-blue" />
              <span className="text-sm font-medium text-duolingo-blue">{user.aiTokens}</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-duolingo-gray-500 hover:text-duolingo-gray-700 rounded-xl hover:bg-duolingo-gray-100 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex">
          {/* Sidebar */}
          <div className="w-80 border-r border-duolingo-gray-200 p-6">
            <h4 className="font-bold text-duolingo-gray-800 mb-4">Coaching Topics</h4>
            <div className="space-y-3">
              {coachingTopics.map((topic) => (
                <motion.button
                  key={topic.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleTopicSelect(topic)}
                  disabled={!hasEnoughTokens(user, 'ai_coaching')}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    selectedTopic === topic.id
                      ? 'border-duolingo-blue bg-duolingo-blue/10'
                      : 'border-duolingo-gray-200 hover:border-duolingo-gray-300'
                  } ${!hasEnoughTokens(user, 'ai_coaching') ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="text-duolingo-blue">{topic.icon}</div>
                    <span className="font-medium text-duolingo-gray-800">{topic.title}</span>
                  </div>
                  <p className="text-sm text-duolingo-gray-600 mb-2">{topic.description}</p>
                  <div className="flex items-center space-x-1 text-xs text-duolingo-blue">
                    <Zap className="h-3 w-3" />
                    <span>{topic.cost} tokens</span>
                  </div>
                </motion.button>
              ))}
            </div>

            {pitch && (
              <div className="mt-6 p-4 bg-duolingo-gray-50 rounded-xl">
                <h5 className="font-medium text-duolingo-gray-800 mb-2">Current Pitch</h5>
                <p className="text-sm text-duolingo-gray-600">{pitch.title}</p>
                <p className="text-xs text-duolingo-gray-500 mt-1">{pitch.category}</p>
              </div>
            )}
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {/* Messages */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              {messages.length === 0 ? (
                <div className="text-center py-12">
                  <Bot className="h-16 w-16 text-duolingo-gray-400 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-duolingo-gray-800 mb-2">
                    Welcome to AI Coaching!
                  </h4>
                  <p className="text-duolingo-gray-600">
                    Select a topic from the sidebar or ask me anything about your business.
                  </p>
                </div>
              ) : (
                messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-4 rounded-2xl ${
                        message.type === 'user'
                          ? 'bg-duolingo-blue text-white'
                          : 'bg-duolingo-gray-100 text-duolingo-gray-800'
                      }`}
                    >
                      <div className="flex items-start space-x-2">
                        {message.type === 'ai' && (
                          <Bot className="h-5 w-5 text-duolingo-blue mt-1 flex-shrink-0" />
                        )}
                        {message.type === 'user' && (
                          <UserIcon className="h-5 w-5 text-white mt-1 flex-shrink-0" />
                        )}
                        <div className="flex-1">
                          <p className="whitespace-pre-wrap">{message.content}</p>
                          <p className={`text-xs mt-2 ${
                            message.type === 'user' ? 'text-blue-200' : 'text-duolingo-gray-500'
                          }`}>
                            {message.timestamp.toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-duolingo-gray-100 p-4 rounded-2xl">
                    <div className="flex items-center space-x-2">
                      <Bot className="h-5 w-5 text-duolingo-blue" />
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-duolingo-blue rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-duolingo-blue rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-duolingo-blue rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-6 border-t border-duolingo-gray-200">
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask me anything about your business..."
                  className="flex-1 px-4 py-3 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-blue focus:border-duolingo-blue transition-all"
                  disabled={!hasEnoughTokens(user, 'ai_coaching')}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || !hasEnoughTokens(user, 'ai_coaching')}
                  className={`px-6 py-3 rounded-2xl font-bold transition-all flex items-center space-x-2 ${
                    inputMessage.trim() && hasEnoughTokens(user, 'ai_coaching')
                      ? 'bg-gradient-to-r from-duolingo-blue to-duolingo-blue-dark text-white shadow-duolingo hover:shadow-duolingo-hover'
                      : 'bg-duolingo-gray-200 text-duolingo-gray-400 cursor-not-allowed'
                  }`}
                >
                  <Send className="h-5 w-5" />
                  <span>Send</span>
                </motion.button>
              </div>
              
              {!hasEnoughTokens(user, 'ai_coaching') && (
                <p className="text-sm text-duolingo-red mt-2">
                  Not enough tokens. You need {AI_TOKEN_COSTS.ai_coaching} tokens to use AI coaching.
                </p>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AICoachingModal;