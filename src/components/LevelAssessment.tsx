import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, ArrowRight, ArrowLeft, CheckCircle, Star, Trophy, Lightbulb } from 'lucide-react';
import { User } from '../types';

interface LevelAssessmentProps {
  user: User;
  onComplete: (level: number, updatedUser: User) => void;
}

interface AssessmentQuestion {
  id: string;
  question: string;
  options: {
    text: string;
    points: number;
    explanation: string;
  }[];
  category: 'business' | 'entrepreneurship' | 'finance' | 'marketing' | 'technology';
}

const assessmentQuestions: AssessmentQuestion[] = [
  {
    id: '1',
    question: 'What is the most important factor when starting a business?',
    category: 'business',
    options: [
      { text: 'Having a lot of money', points: 1, explanation: 'While funding helps, it\'s not the most critical factor' },
      { text: 'Solving a real problem', points: 3, explanation: 'Excellent! Successful businesses solve real problems for customers' },
      { text: 'Having a cool idea', points: 2, explanation: 'Ideas are important, but execution and problem-solving matter more' },
      { text: 'Being the first in the market', points: 2, explanation: 'Being first can help, but solving problems better is more important' }
    ]
  },
  {
    id: '2',
    question: 'What does MVP stand for in business?',
    category: 'entrepreneurship',
    options: [
      { text: 'Most Valuable Player', points: 1, explanation: 'That\'s sports terminology, not business' },
      { text: 'Minimum Viable Product', points: 3, explanation: 'Perfect! MVP is a basic version to test with customers' },
      { text: 'Maximum Value Proposition', points: 2, explanation: 'Close thinking, but not the correct business term' },
      { text: 'Major Victory Point', points: 1, explanation: 'Not a business term' }
    ]
  },
  {
    id: '3',
    question: 'What is the primary purpose of a business plan?',
    category: 'business',
    options: [
      { text: 'To impress investors', points: 2, explanation: 'While it can impress investors, that\'s not the primary purpose' },
      { text: 'To guide business decisions and strategy', points: 3, explanation: 'Exactly! A business plan is your roadmap for success' },
      { text: 'To predict exact future profits', points: 1, explanation: 'Business plans include projections, but can\'t predict exact profits' },
      { text: 'To meet legal requirements', points: 1, explanation: 'Not typically a legal requirement for most businesses' }
    ]
  },
  {
    id: '4',
    question: 'What is "bootstrapping" in business?',
    category: 'finance',
    options: [
      { text: 'Using your own money to start', points: 3, explanation: 'Correct! Bootstrapping means self-funding your business' },
      { text: 'Getting a bank loan', points: 1, explanation: 'That\'s debt financing, not bootstrapping' },
      { text: 'Finding angel investors', points: 1, explanation: 'That\'s external investment, not bootstrapping' },
      { text: 'Selling company shares', points: 1, explanation: 'That\'s equity financing, not bootstrapping' }
    ]
  },
  {
    id: '5',
    question: 'What is the best way to validate a business idea?',
    category: 'entrepreneurship',
    options: [
      { text: 'Ask friends and family', points: 1, explanation: 'They might be biased and not your target customers' },
      { text: 'Do extensive market research online', points: 2, explanation: 'Research helps, but real customer feedback is better' },
      { text: 'Talk to potential customers', points: 3, explanation: 'Perfect! Direct customer feedback is the best validation' },
      { text: 'Trust your gut feeling', points: 1, explanation: 'Intuition helps, but customer validation is more reliable' }
    ]
  },
  {
    id: '6',
    question: 'What does "pivot" mean in business?',
    category: 'entrepreneurship',
    options: [
      { text: 'Giving up on your business', points: 1, explanation: 'Pivoting isn\'t giving up, it\'s adapting' },
      { text: 'Changing your business model or direction', points: 3, explanation: 'Exactly! Pivoting means adapting based on what you learn' },
      { text: 'Hiring more employees', points: 1, explanation: 'That\'s scaling, not pivoting' },
      { text: 'Moving to a new location', points: 1, explanation: 'That\'s relocation, not a business pivot' }
    ]
  },
  {
    id: '7',
    question: 'What is the most effective marketing strategy for a new business?',
    category: 'marketing',
    options: [
      { text: 'Spending lots on advertising', points: 1, explanation: 'Expensive advertising isn\'t always effective for new businesses' },
      { text: 'Understanding your target audience', points: 3, explanation: 'Excellent! Knowing your audience is key to effective marketing' },
      { text: 'Copying successful competitors', points: 2, explanation: 'Learning from competitors helps, but understanding your audience is more important' },
      { text: 'Using all social media platforms', points: 1, explanation: 'Better to focus on platforms where your audience actually is' }
    ]
  },
  {
    id: '8',
    question: 'What is "customer acquisition cost" (CAC)?',
    category: 'finance',
    options: [
      { text: 'How much customers pay you', points: 1, explanation: 'That\'s revenue, not acquisition cost' },
      { text: 'How much it costs to get a new customer', points: 3, explanation: 'Perfect! CAC is your cost to acquire each new customer' },
      { text: 'How much customers are worth', points: 2, explanation: 'That\'s customer lifetime value (CLV), not CAC' },
      { text: 'How much you spend on products', points: 1, explanation: 'That\'s cost of goods sold (COGS), not CAC' }
    ]
  },
  {
    id: '9',
    question: 'What is the main advantage of e-commerce over traditional retail?',
    category: 'technology',
    options: [
      { text: 'No need for customer service', points: 1, explanation: 'E-commerce still requires excellent customer service' },
      { text: 'Lower startup and operational costs', points: 3, explanation: 'Correct! E-commerce typically has lower overhead costs' },
      { text: 'Guaranteed success', points: 1, explanation: 'No business model guarantees success' },
      { text: 'No competition', points: 1, explanation: 'E-commerce is actually very competitive' }
    ]
  },
  {
    id: '10',
    question: 'What should you do if your business isn\'t making profit?',
    category: 'business',
    options: [
      { text: 'Immediately shut down', points: 1, explanation: 'Many successful businesses take time to become profitable' },
      { text: 'Analyze costs and revenue to find solutions', points: 3, explanation: 'Excellent! Understanding your numbers helps you make better decisions' },
      { text: 'Raise prices immediately', points: 2, explanation: 'Price increases might help, but analysis should come first' },
      { text: 'Borrow more money', points: 1, explanation: 'More debt without solving underlying issues isn\'t wise' }
    ]
  }
];

const LevelAssessment: React.FC<LevelAssessmentProps> = ({ user, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [questionId: string]: number }>({});
  const [showResults, setShowResults] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const currentQuestion = assessmentQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / assessmentQuestions.length) * 100;

  const handleAnswerSelect = (optionIndex: number) => {
    setSelectedAnswer(optionIndex);
  };

  const handleNext = () => {
    if (selectedAnswer !== null) {
      const newAnswers = { ...answers, [currentQuestion.id]: selectedAnswer };
      setAnswers(newAnswers);
      setSelectedAnswer(null);

      if (currentQuestionIndex < assessmentQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        calculateResults(newAnswers);
      }
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedAnswer(answers[assessmentQuestions[currentQuestionIndex - 1].id] || null);
    }
  };

  const calculateResults = (finalAnswers: { [questionId: string]: number }) => {
    let score = 0;
    assessmentQuestions.forEach(question => {
      const answerIndex = finalAnswers[question.id];
      if (answerIndex !== undefined) {
        score += question.options[answerIndex].points;
      }
    });

    setTotalScore(score);
    setShowResults(true);

    // Determine level based on score
    let level = 1;
    if (score >= 25) level = 4; // Advanced
    else if (score >= 20) level = 3; // Intermediate-Advanced
    else if (score >= 15) level = 2; // Intermediate
    else level = 1; // Beginner

    // Update user with new level and learning progress
    const updatedUser: User = {
      ...user,
      level,
      learningProgress: {
        ...user.learningProgress,
        currentModule: level === 1 ? 'basics' : level === 2 ? 'intermediate' : level === 3 ? 'advanced' : 'expert'
      }
    };

    setTimeout(() => {
      onComplete(level, updatedUser);
    }, 3000);
  };

  const getLevelInfo = (score: number) => {
    if (score >= 25) return { level: 4, name: 'Advanced Entrepreneur', color: 'duolingo-purple', icon: '🚀' };
    if (score >= 20) return { level: 3, name: 'Intermediate-Advanced', color: 'duolingo-blue', icon: '⭐' };
    if (score >= 15) return { level: 2, name: 'Intermediate', color: 'duolingo-orange', icon: '📈' };
    return { level: 1, name: 'Beginner', color: 'duolingo-green', icon: '🌱' };
  };

  if (showResults) {
    const levelInfo = getLevelInfo(totalScore);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-duolingo-green/10 via-white to-duolingo-blue/10 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-8 max-w-md w-full shadow-card-hover border-4 border-duolingo-gray-100 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
            className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 bg-${levelInfo.color}`}
          >
            <span className="text-3xl">{levelInfo.icon}</span>
          </motion.div>

          <h2 className="text-3xl font-bold text-duolingo-gray-800 mb-2 font-display">
            Assessment Complete!
          </h2>
          
          <div className="bg-duolingo-gray-50 rounded-2xl p-6 mb-6">
            <div className="text-4xl font-bold text-duolingo-green mb-2">
              {totalScore}/30
            </div>
            <h3 className="text-xl font-bold text-duolingo-gray-800 mb-2">
              Level {levelInfo.level}: {levelInfo.name}
            </h3>
            <p className="text-duolingo-gray-600 text-sm">
              {levelInfo.level === 1 && "Perfect starting point! You'll learn the fundamentals of entrepreneurship."}
              {levelInfo.level === 2 && "Good foundation! You're ready for intermediate business concepts."}
              {levelInfo.level === 3 && "Strong knowledge! You can handle advanced entrepreneurship topics."}
              {levelInfo.level === 4 && "Excellent expertise! You're ready for the most challenging content."}
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-center space-x-2 text-duolingo-gray-600">
              <Lightbulb className="h-5 w-5" />
              <span className="text-sm">Personalized learning path created!</span>
            </div>
            
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-2xl"
            >
              🎯
            </motion.div>
            
            <p className="text-sm text-duolingo-gray-600">
              Starting your learning journey in 3 seconds...
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-duolingo-green/10 via-white to-duolingo-blue/10 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <div className="bg-gradient-to-r from-duolingo-green to-duolingo-green-dark p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
            <Target className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-duolingo-gray-800 font-display">
            Level Assessment
          </h1>
          <p className="text-duolingo-gray-600 text-lg">
            Let's determine your starting level with a quick assessment
          </p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-4 shadow-card border-2 border-duolingo-gray-100"
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-bold text-duolingo-gray-600">
              Question {currentQuestionIndex + 1} of {assessmentQuestions.length}
            </span>
            <span className="text-sm font-bold text-duolingo-green">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-duolingo-gray-200 rounded-full h-3">
            <motion.div
              className="bg-gradient-to-r from-duolingo-green to-duolingo-green-dark h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>

        {/* Question Card */}
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-2xl p-8 shadow-card-hover border-2 border-duolingo-gray-100"
        >
          <div className="space-y-6">
            {/* Question */}
            <div className="text-center">
              <div className="bg-duolingo-blue/10 text-duolingo-blue px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
                {currentQuestion.category.charAt(0).toUpperCase() + currentQuestion.category.slice(1)}
              </div>
              <h3 className="text-xl font-bold text-duolingo-gray-800 mb-4">
                {currentQuestion.question}
              </h3>
            </div>

            {/* Answer Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full p-4 rounded-2xl border-2 text-left transition-all font-medium ${
                    selectedAnswer === index
                      ? 'border-duolingo-green bg-duolingo-green/10 text-duolingo-green'
                      : 'border-duolingo-gray-200 hover:border-duolingo-gray-300 text-duolingo-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedAnswer === index
                        ? 'border-duolingo-green bg-duolingo-green'
                        : 'border-duolingo-gray-300'
                    }`}>
                      {selectedAnswer === index && (
                        <CheckCircle className="h-4 w-4 text-white" />
                      )}
                    </div>
                    <span className="flex-1">{option.text}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex justify-between items-center bg-white rounded-2xl p-4 shadow-card border-2 border-duolingo-gray-100">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all ${
              currentQuestionIndex === 0
                ? 'bg-duolingo-gray-100 text-duolingo-gray-400 cursor-not-allowed'
                : 'bg-duolingo-gray-200 text-duolingo-gray-700 hover:bg-duolingo-gray-300'
            }`}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Previous</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
            disabled={selectedAnswer === null}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold transition-all ${
              selectedAnswer !== null
                ? 'bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white shadow-duolingo hover:shadow-duolingo-hover'
                : 'bg-duolingo-gray-200 text-duolingo-gray-400 cursor-not-allowed'
            }`}
          >
            <span>
              {currentQuestionIndex === assessmentQuestions.length - 1 ? 'Finish' : 'Next'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default LevelAssessment;