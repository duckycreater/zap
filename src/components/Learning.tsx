import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Play, CheckCircle, Star, Trophy, Target, Lightbulb, Users, TrendingUp, Award, ArrowRight, ArrowLeft, X, Volume2, VolumeX, Check, AlertCircle } from 'lucide-react';
import { User, LearningModule, Lesson, Quiz, QuizQuestion, InteractiveElement } from '../types';
import { learningModules } from '../data/learningModules';
interface LearningProps {
  user: User;
  onLearningComplete: (pointsEarned: number) => void;
  onUserUpdate: (user: User) => void;
}

const Learning: React.FC<LearningProps> = ({ user, onLearningComplete, onUserUpdate }) => {
  const [selectedModule, setSelectedModule] = useState<LearningModule | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<{ [key: string]: number }>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [isLessonComplete, setIsLessonComplete] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [interactiveState, setInteractiveState] = useState<{[key: string]: any}>({});
  const [interactiveResults, setInteractiveResults] = useState<{[key: string]: boolean}>({});
  const [userLevel, setUserLevel] = useState(user.level || 1);

  const handleModuleSelect = (module: LearningModule) => {
    // Check if user has required level
    if (module.requiredLevel > userLevel) {
      alert(`You need to reach level ${module.requiredLevel} to access this module. Current level: ${userLevel}`);
      return;
    }
    setSelectedModule(module);
    setSelectedLesson(null);
    setShowQuiz(false);
  };

  // Get user's progress for current module
  const getModuleProgress = (moduleId: string) => {
    const completedLessons = user.learningProgress.completedLessons.filter(
      lessonId => learningModules.find(m => m.lessons.some(l => l.id === lessonId))?.id === moduleId
    );
    const totalLessons = learningModules.find(m => m.id === moduleId)?.lessons.length || 0;
    return totalLessons > 0 ? (completedLessons.length / totalLessons) * 100 : 0;
  };

  const isLessonCompleted = (lessonId: string) => {
    return user.learningProgress.completedLessons.includes(lessonId);
  };

  const handleStartLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setCurrentQuestionIndex(0);
    setSelectedAnswers([]);
    setShowResults(false);
    setQuizScore(0);
    setIsLessonComplete(false);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNextQuestion = () => {
    if (selectedLesson?.quiz && currentQuestionIndex < selectedLesson.quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      handleQuizComplete();
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleQuizComplete = () => {
    if (!selectedLesson?.quiz) return;

    let score = 0;
    selectedLesson.quiz.questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        score += question.points;
      }
    });

    const totalPossiblePoints = selectedLesson.quiz.questions.reduce((sum, q) => sum + q.points, 0);
    const percentage = (score / totalPossiblePoints) * 100;
    
    setQuizScore(percentage);
    setShowResults(true);

    // Check if passed
    if (percentage >= selectedLesson.quiz.passingScore) {
      setIsLessonComplete(true);
      
      // Update user progress
      if (!isLessonCompleted(selectedLesson.id)) {
        const updatedProgress = {
          ...user.learningProgress,
          completedLessons: [...user.learningProgress.completedLessons, selectedLesson.id],
          totalLessonsCompleted: user.learningProgress.totalLessonsCompleted + 1,
          pointsFromLearning: user.learningProgress.pointsFromLearning + selectedLesson.pointsReward,
          quizScores: {
            ...user.learningProgress.quizScores,
            [selectedLesson.id]: percentage
          }
        };

        if (percentage === 100) {
          updatedProgress.perfectQuizzes = user.learningProgress.perfectQuizzes + 1;
        }

        const updatedUser = {
          ...user,
          learningProgress: updatedProgress,
          totalScore: user.totalScore + selectedLesson.pointsReward
        };

        onUserUpdate(updatedUser);
        onLearningComplete(selectedLesson.pointsReward);
      }
        
        // Auto-exit lesson after completion
        setTimeout(() => {
          setSelectedLesson(null);
        }, 2000); // 2 second delay to show completion
    }
  };

  const handleRetakeQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers([]);
    setShowResults(false);
    setQuizScore(0);
    setIsLessonComplete(false);
  };

  const handleBackToModules = () => {
    setSelectedModule(null);
    setSelectedLesson(null);
  };

  const handleBackToLessons = () => {
    setSelectedLesson(null);
  };

  // Handle click to move items for interactive elements
  const handleItemClick = (itemId: string, elementId: string, element: InteractiveElement) => {
    const currentState = interactiveState[elementId] || {};
    
    // Handle different interaction types
    if (element.type === 'drag-drop' || element.type === 'dnd' || element.type === 'click-sort') {
      // If item is already placed, remove it (click to remove)
      if (currentState[itemId]) {
        const newState = { ...currentState };
        delete newState[itemId];
        setInteractiveState({
          ...interactiveState,
          [elementId]: newState
        });
        return;
      }
      
      // Find the correct category for this item based on the element's correct answer
      let targetCategory = null;
      
      if (element.correctAnswer && typeof element.correctAnswer === 'object') {
        // For category-based answers, find which category this item belongs to
        for (const [categoryId, items] of Object.entries(element.correctAnswer)) {
          if (Array.isArray(items) && items.includes(itemId)) {
            targetCategory = categoryId;
            break;
          }
        }
      } else if (Array.isArray(element.correctAnswer)) {
        // For simple array answers, place in a default category
        targetCategory = 'correct';
      }
      
      // If we found a target category, place the item there
      if (targetCategory) {
        const newState = {
          ...currentState,
          [itemId]: targetCategory
        };
        
        setInteractiveState({
          ...interactiveState,
          [elementId]: newState
        });
      } else {
        // Fallback: place in first available category
        if (element.data.categories && element.data.categories.length > 0) {
          const firstCategory = element.data.categories[0];
          const newState = {
            ...currentState,
            [itemId]: firstCategory.id
          };
          
          setInteractiveState({
            ...interactiveState,
            [elementId]: newState
          });
        } else {
          // No categories, place in default location
          const newState = {
            ...currentState,
            [itemId]: 'placed'
          };
          
          setInteractiveState({
            ...interactiveState,
            [elementId]: newState
          });
        }
      }
    } else if (element.type === 'click-reveal') {
      // Toggle reveal state
      const newState = {
        ...currentState,
        [itemId]: !currentState[itemId]
      };
      
      setInteractiveState({
        ...interactiveState,
        [elementId]: newState
      });
    } else if (element.type === 'matching') {
      // Handle matching game logic
      const selectedItems = currentState.selected || [];
      
      if (selectedItems.includes(itemId)) {
        // Deselect item
        const newSelected = selectedItems.filter(id => id !== itemId);
        setInteractiveState({
          ...interactiveState,
          [elementId]: { ...currentState, selected: newSelected }
        });
      } else if (selectedItems.length < 2) {
        // Select item
        const newSelected = [...selectedItems, itemId];
        setInteractiveState({
          ...interactiveState,
          [elementId]: { ...currentState, selected: newSelected }
        });
        
        // Check for match if two items selected
        if (newSelected.length === 2) {
          setTimeout(() => {
            const [item1, item2] = newSelected;
            const isMatch = checkMatchingPair(item1, item2, element);
            
            if (isMatch) {
              // Mark as matched
              const matched = currentState.matched || [];
              setInteractiveState({
                ...interactiveState,
                [elementId]: { 
                  ...currentState, 
                  selected: [], 
                  matched: [...matched, item1, item2] 
                }
              });
            } else {
              // Clear selection
              setInteractiveState({
                ...interactiveState,
                [elementId]: { ...currentState, selected: [] }
              });
            }
          }, 1000);
        }
      }
    } else if (element.type === 'slider') {
      // Handle slider interaction
      const value = parseInt(itemId) || 0;
      setInteractiveState({
        ...interactiveState,
        [elementId]: { ...currentState, value }
      });
    } else if (element.type === 'shooting') {
      // Select target for shooting and auto-check
      const newState = { ...currentState, selected: itemId };
      setInteractiveState({
        ...interactiveState,
        [elementId]: newState
      });
      // Auto check after selection with a delay for "shooting" effect
      setTimeout(() => {
        checkInteractiveAnswer(elementId, element);
      }, 500);
    } else if (element.type === 'strategy') {
      // Add choice to strategy sequence
      const choices = currentState.choices || [];
      const newState = { ...currentState, choices: [...choices, itemId] };
      setInteractiveState({
        ...interactiveState,
        [elementId]: newState
      });
    }
  };
  
  // Helper function to check matching pairs
  const checkMatchingPair = (item1: string, item2: string, element: InteractiveElement) => {
    if (element.correctAnswer && typeof element.correctAnswer === 'object') {
      // Check if items form a correct pair
      for (const [key, value] of Object.entries(element.correctAnswer)) {
        if ((key === item1 && value === item2) || (key === item2 && value === item1)) {
          return true;
        }
      }
    }
    return false;
  };
  
  // Check if interactive element answers are correct
  const checkInteractiveAnswer = (elementId: string, element: InteractiveElement) => {
    const currentState = interactiveState[elementId] || {};
    let isCorrect = false;
    
    if (element.type === 'drag-drop' || element.type === 'dnd' || element.type === 'click-sort') {
      // For simple array of correct answers
      if (Array.isArray(element.correctAnswer)) {
        // Check if all correct items are placed
        isCorrect = element.correctAnswer.every(id => currentState[id] !== undefined);
      } 
      // For category-based correct answers
      else if (typeof element.correctAnswer === 'object') {
        // Check if all items are in their correct categories
        const allItems = (element.data.items || []);
        let correctPlacements = 0;
        let totalItems = allItems.length;
        
        for (const item of allItems) {
          const itemPlacement = currentState[item.id];
          if (itemPlacement) {
            // Find which category this item should be in
            for (const [categoryId, correctItems] of Object.entries(element.correctAnswer)) {
              if (Array.isArray(correctItems) && correctItems.includes(item.id)) {
                if (itemPlacement === categoryId) {
                  correctPlacements++;
                }
                break;
              }
            }
          }
        }
        
        isCorrect = correctPlacements === totalItems;
      }
    } else if (element.type === 'click-reveal') {
      // Check if all required items are revealed
      if (Array.isArray(element.correctAnswer)) {
        isCorrect = element.correctAnswer.every(id => currentState[id] === true);
      }
    } else if (element.type === 'matching') {
      // Check if all pairs are matched
      const matched = currentState.matched || [];
      const totalItems = element.data.items ? element.data.items.length : 0;
      isCorrect = matched.length === totalItems;
    } else if (element.type === 'slider') {
      // Check if slider value is correct
      const currentValue = currentState.value || 0;
      isCorrect = currentValue === element.correctAnswer;
    } else if (element.type === 'fill-blank') {
      // Check if all blanks are filled correctly
      if (typeof element.correctAnswer === 'object') {
        isCorrect = Object.entries(element.correctAnswer).every(([key, value]) => 
          currentState[key] && currentState[key].toLowerCase().trim() === value.toLowerCase().trim()
        );
      }
    } else if (element.type === 'shooting') {
      // Check if selected target is correct
      isCorrect = currentState.selected === element.correctAnswer;
    } else if (element.type === 'strategy') {
      // Check if sequence of choices matches correct answer
      isCorrect = JSON.stringify(currentState.choices) === JSON.stringify(element.correctAnswer);
    }
    
    // Update results
    setInteractiveResults({
      ...interactiveResults,
      [elementId]: isCorrect
    });
    
    return isCorrect;
  };
  
  // Reset an interactive element
  const resetInteractiveElement = (elementId: string) => {
    const newState = { ...interactiveState };
    delete newState[elementId];
    setInteractiveState(newState);
    
    const newResults = { ...interactiveResults };
    delete newResults[elementId];
    setInteractiveResults(newResults);
  };
  
  // Check if all interactive elements are completed correctly
  const areAllInteractiveElementsCorrect = () => {
    if (!selectedLesson?.interactiveElements) return false;
    
    return selectedLesson.interactiveElements.every(element => 
      interactiveResults[element.id] === true
    );
  };

  // Fun content generators
  const getFunFacts = (lessonId: string) => {
    const facts = [
      { emoji: '💰', title: 'Teen Millionaires', description: 'Over 1,000 teenagers become millionaires every year through business!' },
      { emoji: '🚀', title: 'Young Founders', description: 'Facebook was started by a 19-year-old, Snapchat by 21-year-olds!' },
      { emoji: '📱', title: 'App Success', description: 'The average successful app makes $10,000+ per month!' },
      { emoji: '🎯', title: 'Business Ideas', description: 'Most successful businesses solve simple, everyday problems!' },
      { emoji: '💡', title: 'Innovation Speed', description: 'New businesses are created every 2 minutes in the US!' },
      { emoji: '🌟', title: 'Teen Power', description: 'Teens spend over $143 billion annually - huge market power!' }
    ];
    return facts.slice(0, 4);
  };

  const getSuccessStories = (lessonId: string) => {
    const stories = [
      {
        name: 'Emma Chen',
        age: 17,
        achievement: 'Made $50K with eco-friendly phone cases',
        story: 'Started selling biodegradable phone cases at school, now ships worldwide!',
        lesson: 'Start small, think big - solve problems you see daily',
        image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      {
        name: 'Marcus Johnson',
        age: 16,
        achievement: 'Built tutoring app with 10K+ users',
        story: 'Created an app to connect students for peer tutoring after struggling in math.',
        lesson: 'Your biggest problems can become your biggest opportunities',
        image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400'
      }
    ];
    return stories;
  };

  const getVisualCards = (lessonId: string) => {
    const cards = [
      { icon: '💼', title: 'Business Model', description: 'How you make money', category: 'Strategy' },
      { icon: '🎯', title: 'Target Market', description: 'Who buys your product', category: 'Marketing' },
      { icon: '💰', title: 'Revenue Streams', description: 'Different ways to earn', category: 'Finance' },
      { icon: '🚀', title: 'Growth Hacking', description: 'Smart ways to grow fast', category: 'Growth' },
      { icon: '🤝', title: 'Partnerships', description: 'Team up for success', category: 'Strategy' },
      { icon: '📊', title: 'Analytics', description: 'Measure what matters', category: 'Data' }
    ];
    return cards;
  };

  const getProTips = (lessonId: string) => {
    const tips = [
      {
        emoji: '🎯',
        title: 'Start with ONE problem',
        description: 'Focus on solving one specific problem really well before expanding.',
        actionable: 'Write down 3 problems you face daily, pick the most annoying one'
      },
      {
        emoji: '💬',
        title: 'Talk to customers FIRST',
        description: 'Validate your idea by talking to potential customers before building anything.',
        actionable: 'Interview 10 people about the problem you want to solve'
      },
      {
        emoji: '📱',
        title: 'Use social media smartly',
        description: 'Build your audience while developing your product - document the journey!',
        actionable: 'Post daily updates about your business journey on TikTok/Instagram'
      }
    ];
    return tips;
  };

  const getChallenge = (lessonId: string) => {
    const challenges = [
      {
        title: 'Find 3 Business Problems Today',
        description: 'Look around your school, home, or community. What problems do you notice that could be solved with a business?',
        points: 50,
        timeEstimate: '30 minutes'
      },
      {
        title: 'Interview 5 Potential Customers',
        description: 'Pick one problem and ask 5 people about it. Do they have this problem? How do they currently solve it?',
        points: 100,
        timeEstimate: '1 hour'
      }
    ];
    return challenges[Math.floor(Math.random() * challenges.length)];
  };

  // Render interactive element
  const renderInteractiveElement = (element: InteractiveElement) => {
    const currentState = interactiveState[element.id] || {};
    
    if (element.type === 'drag-drop' || element.type === 'dnd' || element.type === 'click-sort') {
      
      return (
        <div key={element.id} className="mb-8">
          <h3 className="text-xl font-bold text-duolingo-gray-800 mb-3">{element.title}</h3>
          <p className="text-duolingo-gray-600 mb-4">{element.description}</p>
          
          <div className="bg-white p-6 rounded-xl shadow-md">
            {/* Source items */}
            <div className="mb-6">
              <h4 className="font-bold text-lg mb-3 text-center">Click items to sort them:</h4>
              <div className="flex flex-wrap gap-3 p-4 bg-duolingo-gray-100 rounded-lg min-h-[100px] justify-center">
                {(element.data.items || []).map((item: any) => {
                  // Only show items that haven't been moved to categories
                  if (currentState[item.id]) return null;
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleItemClick(item.id, element.id, element)}
                      className="bg-duolingo-green-light p-3 rounded-lg text-center shadow-sm hover:bg-duolingo-green hover:text-white transition-all cursor-pointer transform hover:scale-105"
                      title="Click to sort this item"
                    >
                      <div className="text-2xl mb-1">{item.emoji}</div>
                      <p className="text-sm font-medium">{item.text}</p>
                      {item.price && <p className="text-xs text-duolingo-red">${item.price}</p>}
                    </button>
                  );
                })}
              </div>
            </div>
            
            {/* Categories/slots */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {element.data.categories && element.data.categories.length > 0 ? (
                element.data.categories.map((category: any) => (
                  <div key={category.id} className="flex flex-col">
                    <h4 className="font-bold text-lg mb-2 text-center">{category.name}</h4>
                    <div className="bg-duolingo-gray-50 p-4 rounded-lg border-2 border-dashed border-duolingo-gray-300 min-h-[150px]">
                      <div className="flex flex-wrap gap-2">
                        {/* Show items that have been moved to this category */}
                        {(element.data.items || []).map((item: any) => {
                          if (currentState[item.id] !== category.id) return null;
                          
                          return (
                            <button
                              key={item.id}
                              onClick={() => handleItemClick(item.id, element.id, element)}
                              className="bg-duolingo-green-light p-3 rounded-lg text-center shadow-sm hover:bg-duolingo-red hover:text-white transition-all cursor-pointer"
                              title="Click to remove"
                            >
                              <div className="text-2xl mb-1">{item.emoji}</div>
                              <p className="text-sm font-medium">{item.text}</p>
                              {item.price && <p className="text-xs text-duolingo-red">${item.price}</p>}
                            </button>
                          );
                        })}
                      </div>
                      {Object.entries(currentState).filter(([_, cat]) => cat === category.id).length === 0 && (
                        <p className="text-duolingo-gray-500 text-center text-sm mt-8">
                          {category.name === 'NEEDS (Survival Items)' ? 'Click survival items to place them here' : 'Click luxury items to place them here'}
                        </p>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col col-span-2">
                  <h4 className="font-bold text-lg mb-2 text-center">Your Answer</h4>
                  <div className="bg-duolingo-gray-50 p-4 rounded-lg border-2 border-dashed border-duolingo-gray-300 min-h-[150px]">
                    <div className="flex flex-wrap gap-2">
                      {/* Show items that have been moved here */}
                      {(element.data.items || []).map((item: any) => {
                        if (currentState[item.id] !== 'correct') return null;
                        
                        return (
                          <button
                            key={item.id}
                            onClick={() => handleItemClick(item.id, element.id, element)}
                            className="bg-duolingo-green-light p-3 rounded-lg text-center shadow-sm hover:bg-duolingo-red hover:text-white transition-all cursor-pointer"
                            title="Click to remove this item"
                          >
                            <div className="text-2xl mb-1">{item.emoji}</div>
                            <p className="text-sm font-medium">{item.text}</p>
                            {item.price && <p className="text-xs text-duolingo-red">${item.price}</p>}
                          </button>
                        );
                      })}
                    </div>
                    {Object.keys(currentState).length === 0 && (
                      <p className="text-duolingo-gray-500 text-center text-sm mt-8">Click items above to place them here</p>
                    )}
                  </div>
                </div>
              )}
            </div>
            
            <div className="mt-6 flex justify-between">
              <button
                onClick={() => resetInteractiveElement(element.id)}
                className="px-4 py-2 bg-duolingo-gray-200 text-duolingo-gray-700 rounded-lg hover:bg-duolingo-gray-300 transition-colors flex items-center gap-2 font-medium"
              >
                <X size={16} />
                <span>Reset</span>
              </button>
              
              <button
                onClick={() => checkInteractiveAnswer(element.id, element)}
                className="px-4 py-2 bg-duolingo-green text-white rounded-lg hover:bg-duolingo-green-dark transition-colors flex items-center gap-2 font-medium"
              >
                <Check size={16} />
                <span>Check Answer</span>
              </button>
            </div>
            
            {/* Feedback message */}
            {interactiveResults[element.id] !== undefined && (
              <div className={`mt-4 p-4 rounded-lg ${
                interactiveResults[element.id] 
                  ? 'bg-duolingo-green/10 text-duolingo-green border border-duolingo-green/20' 
                  : 'bg-duolingo-red/10 text-duolingo-red border border-duolingo-red/20'
              }`}>
                <div className="flex items-center gap-2">
                  {interactiveResults[element.id] 
                    ? <CheckCircle size={20} /> 
                    : <AlertCircle size={20} />
                  }
                  <p className="font-medium">
                    {interactiveResults[element.id] 
                      ? 'Great job! That\'s correct!' 
                      : 'Not quite right. Try again!'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    } else if (element.type === 'click-reveal') {
      return (
        <div key={element.id} className="mb-8">
          <h3 className="text-xl font-bold text-duolingo-gray-800 mb-3">{element.title}</h3>
          <p className="text-duolingo-gray-600 mb-4">{element.description}</p>
          
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {(element.data.items || []).map((item: any) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id, element.id, element)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    currentState[item.id] 
                      ? 'border-duolingo-green bg-duolingo-green/10 text-duolingo-green' 
                      : 'border-duolingo-gray-300 hover:border-duolingo-green/50'
                  }`}
                >
                  <div className="text-3xl mb-2">{item.emoji}</div>
                  <p className="font-medium">{item.text}</p>
                  {currentState[item.id] && (
                    <p className="text-sm mt-2 text-duolingo-green">✓ Revealed</p>
                  )}
                </button>
              ))}
            </div>
            
            <div className="mt-6 flex justify-between">
              <button
                onClick={() => resetInteractiveElement(element.id)}
                className="px-4 py-2 bg-duolingo-gray-200 text-duolingo-gray-700 rounded-lg hover:bg-duolingo-gray-300 transition-colors flex items-center gap-2 font-medium"
              >
                <X size={16} />
                <span>Reset</span>
              </button>
              
              <button
                onClick={() => checkInteractiveAnswer(element.id, element)}
                className="px-4 py-2 bg-duolingo-green text-white rounded-lg hover:bg-duolingo-green-dark transition-colors flex items-center gap-2 font-medium"
              >
                <Check size={16} />
                <span>Check Answer</span>
              </button>
            </div>
            
            {/* Feedback message */}
            {interactiveResults[element.id] !== undefined && (
              <div className={`mt-4 p-4 rounded-lg ${
                interactiveResults[element.id] 
                  ? 'bg-duolingo-green/10 text-duolingo-green border border-duolingo-green/20' 
                  : 'bg-duolingo-red/10 text-duolingo-red border border-duolingo-red/20'
              }`}>
                <div className="flex items-center gap-2">
                  {interactiveResults[element.id] 
                    ? <CheckCircle size={20} /> 
                    : <AlertCircle size={20} />
                  }
                  <p className="font-medium">
                    {interactiveResults[element.id] 
                      ? 'Perfect! You found all the correct items!' 
                      : 'Keep looking! You need to reveal all the correct items.'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    } else if (element.type === 'matching') {
      const selected = currentState.selected || [];
      const matched = currentState.matched || [];
      
      return (
        <div key={element.id} className="mb-8">
          <h3 className="text-xl font-bold text-duolingo-gray-800 mb-3">{element.title}</h3>
          <p className="text-duolingo-gray-600 mb-4">{element.description}</p>
          
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {(element.data.items || []).map((item: any) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id, element.id, element)}
                  disabled={matched.includes(item.id)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    matched.includes(item.id)
                      ? 'border-duolingo-green bg-duolingo-green/20 text-duolingo-green cursor-not-allowed'
                      : selected.includes(item.id)
                      ? 'border-duolingo-blue bg-duolingo-blue/10 text-duolingo-blue'
                      : 'border-duolingo-gray-300 hover:border-duolingo-blue/50'
                  }`}
                >
                  <div className="text-3xl mb-2">{item.emoji}</div>
                  <p className="font-medium text-sm">{item.text}</p>
                  {matched.includes(item.id) && (
                    <p className="text-xs mt-1 text-duolingo-green">✓ Matched</p>
                  )}
                </button>
              ))}
            </div>
            
            <div className="mt-4 text-center text-sm text-duolingo-gray-600">
              Click two items to match them. Selected: {selected.length}/2
            </div>
            
            <div className="mt-6 flex justify-between">
              <button
                onClick={() => resetInteractiveElement(element.id)}
                className="px-4 py-2 bg-duolingo-gray-200 text-duolingo-gray-700 rounded-lg hover:bg-duolingo-gray-300 transition-colors flex items-center gap-2 font-medium"
              >
                <X size={16} />
                <span>Reset</span>
              </button>
              
              <button
                onClick={() => checkInteractiveAnswer(element.id, element)}
                className="px-4 py-2 bg-duolingo-green text-white rounded-lg hover:bg-duolingo-green-dark transition-colors flex items-center gap-2 font-medium"
              >
                <Check size={16} />
                <span>Check Answer</span>
              </button>
            </div>
            
            {/* Feedback message */}
            {interactiveResults[element.id] !== undefined && (
              <div className={`mt-4 p-4 rounded-lg ${
                interactiveResults[element.id] 
                  ? 'bg-duolingo-green/10 text-duolingo-green border border-duolingo-green/20' 
                  : 'bg-duolingo-red/10 text-duolingo-red border border-duolingo-red/20'
              }`}>
                <div className="flex items-center gap-2">
                  {interactiveResults[element.id] 
                    ? <CheckCircle size={20} /> 
                    : <AlertCircle size={20} />
                  }
                  <p className="font-medium">
                    {interactiveResults[element.id] 
                      ? 'Excellent! All pairs matched correctly!' 
                      : 'Keep trying! Match all the pairs correctly.'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    } else if (element.type === 'slider') {
      const currentValue = currentState.value || element.data.min || 0;
      
      return (
        <div key={element.id} className="mb-8">
          <h3 className="text-xl font-bold text-duolingo-gray-800 mb-3">{element.title}</h3>
          <p className="text-duolingo-gray-600 mb-4">{element.description}</p>
          
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-duolingo-green mb-2">
                  {currentValue}{element.data.unit || ''}
                </div>
                <p className="text-duolingo-gray-600">{element.data.label || 'Value'}</p>
              </div>
              
              <div className="px-4">
                <input
                  type="range"
                  min={element.data.min || 0}
                  max={element.data.max || 100}
                  step={element.data.step || 1}
                  value={currentValue}
                  onChange={(e) => handleItemClick(e.target.value, element.id, element)}
                  className="w-full h-2 bg-duolingo-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-sm text-duolingo-gray-500 mt-2">
                  <span>{element.data.min || 0}{element.data.unit || ''}</span>
                  <span>{element.data.max || 100}{element.data.unit || ''}</span>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-between">
              <button
                onClick={() => resetInteractiveElement(element.id)}
                className="px-4 py-2 bg-duolingo-gray-200 text-duolingo-gray-700 rounded-lg hover:bg-duolingo-gray-300 transition-colors flex items-center gap-2 font-medium"
              >
                <X size={16} />
                <span>Reset</span>
              </button>
              
              <button
                onClick={() => checkInteractiveAnswer(element.id, element)}
                className="px-4 py-2 bg-duolingo-green text-white rounded-lg hover:bg-duolingo-green-dark transition-colors flex items-center gap-2 font-medium"
              >
                <Check size={16} />
                <span>Check Answer</span>
              </button>
            </div>
            
            {/* Feedback message */}
            {interactiveResults[element.id] !== undefined && (
              <div className={`mt-4 p-4 rounded-lg ${
                interactiveResults[element.id] 
                  ? 'bg-duolingo-green/10 text-duolingo-green border border-duolingo-green/20' 
                  : 'bg-duolingo-red/10 text-duolingo-red border border-duolingo-red/20'
              }`}>
                <div className="flex items-center gap-2">
                  {interactiveResults[element.id] 
                    ? <CheckCircle size={20} /> 
                    : <AlertCircle size={20} />
                  }
                  <p className="font-medium">
                    {interactiveResults[element.id] 
                      ? 'Perfect! You found the correct value!' 
                      : `Try again! The correct answer is ${element.correctAnswer}${element.data.unit || ''}.`}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    } else if (element.type === 'fill-blank') {
      return (
        <div key={element.id} className="mb-8">
          <h3 className="text-xl font-bold text-duolingo-gray-800 mb-3">{element.title}</h3>
          <p className="text-duolingo-gray-600 mb-4">{element.description}</p>
          
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="space-y-4">
              {element.data.blanks && element.data.blanks.map((blank: any, index: number) => (
                <div key={blank.id} className="space-y-2">
                  <label className="block font-medium text-duolingo-gray-800">
                    {blank.question}
                  </label>
                  <input
                    type="text"
                    value={currentState[blank.id] || ''}
                    onChange={(e) => {
                      setInteractiveState({
                        ...interactiveState,
                        [element.id]: {
                          ...currentState,
                          [blank.id]: e.target.value
                        }
                      });
                    }}
                    placeholder={blank.placeholder || 'Enter your answer...'}
                    className="w-full px-4 py-2 border-2 border-duolingo-gray-300 rounded-lg focus:border-duolingo-green focus:outline-none transition-colors"
                  />
                </div>
              ))}
            </div>
            
            <div className="mt-6 flex justify-between">
              <button
                onClick={() => resetInteractiveElement(element.id)}
                className="px-4 py-2 bg-duolingo-gray-200 text-duolingo-gray-700 rounded-lg hover:bg-duolingo-gray-300 transition-colors flex items-center gap-2 font-medium"
              >
                <X size={16} />
                <span>Reset</span>
              </button>
              
              <button
                onClick={() => checkInteractiveAnswer(element.id, element)}
                className="px-4 py-2 bg-duolingo-green text-white rounded-lg hover:bg-duolingo-green-dark transition-colors flex items-center gap-2 font-medium"
              >
                <Check size={16} />
                <span>Check Answer</span>
              </button>
            </div>
            
            {/* Feedback message */}
            {interactiveResults[element.id] !== undefined && (
              <div className={`mt-4 p-4 rounded-lg ${
                interactiveResults[element.id] 
                  ? 'bg-duolingo-green/10 text-duolingo-green border border-duolingo-green/20' 
                  : 'bg-duolingo-red/10 text-duolingo-red border border-duolingo-red/20'
              }`}>
                <div className="flex items-center gap-2">
                  {interactiveResults[element.id] 
                    ? <CheckCircle size={20} /> 
                    : <AlertCircle size={20} />
                  }
                  <p className="font-medium">
                    {interactiveResults[element.id] 
                      ? 'Excellent! All answers are correct!' 
                      : 'Some answers need correction. Check your responses and try again.'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    } else if (element.type === 'shooting') {
      return (
        <div key={element.id} className="mb-8">
          <h3 className="text-xl font-bold text-duolingo-gray-800 mb-3">{element.title}</h3>
          <p className="text-duolingo-gray-600 mb-4">{element.description}</p>
          
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="grid grid-cols-3 gap-4">
              {(element.data.targets || []).map((target: any) => (
                <motion.button
                  key={target.id}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleItemClick(target.id, element.id, element)}
                  className={`p-4 rounded-full bg-duolingo-red text-white font-bold transition-all ${
                    currentState.selected === target.id ? 'opacity-50' : ''
                  }`}
                >
                  {target.text}
                </motion.button>
              ))}
            </div>
            
            <div className="mt-6 flex justify-between">
              <button
                onClick={() => resetInteractiveElement(element.id)}
                className="px-4 py-2 bg-duolingo-gray-200 text-duolingo-gray-700 rounded-lg hover:bg-duolingo-gray-300 transition-colors flex items-center gap-2 font-medium"
              >
                <X size={16} />
                <span>Reset</span>
              </button>
              
              <button
                onClick={() => checkInteractiveAnswer(element.id, element)}
                className="px-4 py-2 bg-duolingo-green text-white rounded-lg hover:bg-duolingo-green-dark transition-colors flex items-center gap-2 font-medium"
              >
                <Check size={16} />
                <span>Check Answer</span>
              </button>
            </div>
            
            {/* Feedback message */}
            {interactiveResults[element.id] !== undefined && (
              <div className={`mt-4 p-4 rounded-lg ${
                interactiveResults[element.id] 
                  ? 'bg-duolingo-green/10 text-duolingo-green border border-duolingo-green/20' 
                  : 'bg-duolingo-red/10 text-duolingo-red border border-duolingo-red/20'
              }`}>
                <div className="flex items-center gap-2">
                  {interactiveResults[element.id] 
                    ? <CheckCircle size={20} /> 
                    : <AlertCircle size={20} />
                  }
                  <p className="font-medium">
                    {interactiveResults[element.id] 
                      ? 'Direct hit! Correct!' 
                      : 'Missed the target. Try again!'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    } else if (element.type === 'strategy') {
      const choices = currentState.choices || [];
      
      return (
        <div key={element.id} className="mb-8">
          <h3 className="text-xl font-bold text-duolingo-gray-800 mb-3">{element.title}</h3>
          <p className="text-duolingo-gray-600 mb-4">{element.description}</p>
          
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="space-y-4">
              <p className="text-center font-medium">Your Strategy Path: {choices.join(' -> ')}</p>
              <div className="grid grid-cols-2 gap-4">
                {(element.data.choices || []).map((choice: any) => (
                  <button
                    key={choice.id}
                    onClick={() => handleItemClick(choice.id, element.id, element)}
                    className="p-4 rounded-lg border-2 border-duolingo-blue hover:bg-duolingo-blue/10 transition-all"
                  >
                    {choice.text}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="mt-6 flex justify-between">
              <button
                onClick={() => resetInteractiveElement(element.id)}
                className="px-4 py-2 bg-duolingo-gray-200 text-duolingo-gray-700 rounded-lg hover:bg-duolingo-gray-300 transition-colors flex items-center gap-2 font-medium"
              >
                <X size={16} />
                <span>Reset</span>
              </button>
              
              <button
                onClick={() => checkInteractiveAnswer(element.id, element)}
                className="px-4 py-2 bg-duolingo-green text-white rounded-lg hover:bg-duolingo-green-dark transition-colors flex items-center gap-2 font-medium"
              >
                <Check size={16} />
                <span>Check Strategy</span>
              </button>
            </div>
            
            {/* Feedback message */}
            {interactiveResults[element.id] !== undefined && (
              <div className={`mt-4 p-4 rounded-lg ${
                interactiveResults[element.id] 
                  ? 'bg-duolingo-green/10 text-duolingo-green border border-duolingo-green/20' 
                  : 'bg-duolingo-red/10 text-duolingo-red border border-duolingo-red/20'
              }`}>
                <div className="flex items-center gap-2">
                  {interactiveResults[element.id] 
                    ? <CheckCircle size={20} /> 
                    : <AlertCircle size={20} />
                  }
                  <p className="font-medium">
                    {interactiveResults[element.id] 
                      ? 'Winning strategy! Correct!' 
                      : 'Strategy needs adjustment. Try a different path!'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }
    
    return (
      <div key={element.id} className="mb-8">
        <h3 className="text-xl font-bold text-duolingo-gray-800 mb-3">{element.title}</h3>
        <p className="text-duolingo-gray-600 mb-4">{element.description}</p>
        <div className="bg-duolingo-gray-100 p-4 rounded-lg">
          <p>Interactive element type "{element.type}" not implemented yet.</p>
        </div>
      </div>
    );
  };

  // Quiz View
  if (selectedLesson?.quiz && !showResults) {
    const currentQuestion = selectedLesson.quiz.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / selectedLesson.quiz.questions.length) * 100;

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Quiz Header - Mobile optimized */}
        <div className="bg-white rounded-2xl p-4 shadow-card border-2 border-duolingo-gray-100">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={handleBackToLessons}
              className="p-2 text-duolingo-gray-600 hover:text-duolingo-gray-800 rounded-xl hover:bg-duolingo-gray-100 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <h2 className="text-lg font-bold text-duolingo-gray-800 text-center flex-1 px-2">
              {selectedLesson.title}
            </h2>
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 text-duolingo-gray-600 hover:text-duolingo-gray-800 rounded-xl hover:bg-duolingo-gray-100 transition-colors"
            >
              {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-duolingo-gray-200 rounded-full h-3 mb-2">
            <motion.div
              className="bg-gradient-to-r from-duolingo-green to-duolingo-green-dark h-3 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <p className="text-sm text-duolingo-gray-600 text-center">
            Question {currentQuestionIndex + 1} of {selectedLesson.quiz.questions.length}
          </p>
        </div>

        {/* Question Card - Mobile optimized */}
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-2xl p-6 shadow-card-hover border-2 border-duolingo-gray-100"
        >
          <div className="space-y-6">
            {/* Question */}
            <div className="text-center">
              <h3 className="text-xl font-bold text-duolingo-gray-800 mb-4">
                {currentQuestion.question}
              </h3>
              {currentQuestion.image && (
                <img
                  src={currentQuestion.image}
                  alt="Question illustration"
                  className="w-full max-w-md mx-auto rounded-xl mb-4"
                />
              )}
            </div>

            {/* Answer Options - Mobile optimized */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full p-4 rounded-2xl border-2 text-left transition-all font-medium ${
                    selectedAnswers[currentQuestionIndex] === index
                      ? 'border-duolingo-green bg-duolingo-green/10 text-duolingo-green'
                      : 'border-duolingo-gray-200 hover:border-duolingo-gray-300 text-duolingo-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedAnswers[currentQuestionIndex] === index
                        ? 'border-duolingo-green bg-duolingo-green'
                        : 'border-duolingo-gray-300'
                    }`}>
                      {selectedAnswers[currentQuestionIndex] === index && (
                        <CheckCircle className="h-4 w-4 text-white" />
                      )}
                    </div>
                    <span className="flex-1">{option}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Navigation - Mobile optimized */}
        <div className="flex justify-between items-center bg-white rounded-2xl p-4 shadow-card border-2 border-duolingo-gray-100">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePreviousQuestion}
            disabled={currentQuestionIndex === 0}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all ${
              currentQuestionIndex === 0
                ? 'bg-duolingo-gray-100 text-duolingo-gray-400 cursor-not-allowed'
                : 'bg-duolingo-gray-200 text-duolingo-gray-700 hover:bg-duolingo-gray-300'
            }`}
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Previous</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNextQuestion}
            disabled={selectedAnswers[currentQuestionIndex] === undefined}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold transition-all ${
              selectedAnswers[currentQuestionIndex] !== undefined
                ? 'bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white shadow-duolingo hover:shadow-duolingo-hover'
                : 'bg-duolingo-gray-200 text-duolingo-gray-400 cursor-not-allowed'
            }`}
          >
            <span>
              {currentQuestionIndex === selectedLesson.quiz.questions.length - 1 ? 'Finish' : 'Next'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    );
  }

  // Check if next lesson is available
  const getNextAvailableLesson = (currentLessonId: string) => {
    if (!selectedModule) return null;
    
    const currentIndex = selectedModule.lessons.findIndex(lesson => lesson.id === currentLessonId);
    if (currentIndex === -1 || currentIndex === selectedModule.lessons.length - 1) return null;
    
    const nextLesson = selectedModule.lessons[currentIndex + 1];
    const isNextLessonUnlocked = currentIndex === 0 || isLessonCompleted(selectedModule.lessons[currentIndex].id);
    
    return isNextLessonUnlocked ? nextLesson : null;
  };
  // Quiz Results View
  if (showResults && selectedLesson) {
    const passed = quizScore >= (selectedLesson.quiz?.passingScore || 70);
    const nextLesson = getNextAvailableLesson(selectedLesson.id);
    
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-8 shadow-card-hover text-center border-4 border-duolingo-gray-100"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
            className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 ${
              passed ? 'bg-duolingo-green' : 'bg-duolingo-orange'
            }`}
          >
            {passed ? (
              <Trophy className="h-10 w-10 text-white" />
            ) : (
              <Target className="h-10 w-10 text-white" />
            )}
          </motion.div>

          <h2 className="text-3xl font-bold text-duolingo-gray-800 mb-4">
            {passed ? '🎉 Congratulations!' : '📚 Keep Learning!'}
          </h2>
          
          <div className="bg-duolingo-gray-50 rounded-2xl p-6 mb-6">
            <div className="text-4xl font-bold text-duolingo-green mb-2">
              {Math.round(quizScore)}%
            </div>
            <p className="text-duolingo-gray-600">
              {passed 
                ? `You passed! You earned ${selectedLesson.pointsReward} points!`
                : `You need ${selectedLesson.quiz?.passingScore || 70}% to pass. Try again!`
              }
            </p>
          </div>

          {/* Action Buttons - Mobile optimized */}
          <div className="space-y-3">
            {!passed && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleRetakeQuiz}
                className="w-full bg-duolingo-blue text-white px-6 py-3 rounded-2xl font-bold hover:bg-duolingo-blue-dark transition-colors shadow-lg"
              >
                Try Again
              </motion.button>
            )}
            
            {passed && nextLesson && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSelectedLesson(null);
                  setTimeout(() => {
                    handleStartLesson(nextLesson);
                  }, 500);
                }}
                className="w-full bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white px-6 py-3 rounded-2xl font-bold shadow-duolingo hover:shadow-duolingo-hover transition-all flex items-center justify-center space-x-2"
              >
                <span>Continue to Next Lesson</span>
                <ArrowRight className="h-5 w-5" />
              </motion.button>
            )}
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBackToLessons}
              className="w-full bg-duolingo-gray-200 text-duolingo-gray-700 px-6 py-3 rounded-2xl font-bold hover:bg-duolingo-gray-300 transition-colors"
            >
              {passed && nextLesson ? 'Back to Lesson Menu' : 'Back to Lessons'}
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }
  
  // Interactive Lesson View
  if (selectedLesson?.type === 'interactive') {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Lesson Header - Mobile optimized */}
        <div className="bg-white rounded-2xl p-4 shadow-card border-2 border-duolingo-gray-100">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBackToLessons}
              className="p-2 text-duolingo-gray-600 hover:text-duolingo-gray-800 rounded-xl hover:bg-duolingo-gray-100 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <h2 className="text-lg font-bold text-duolingo-gray-800 text-center flex-1 px-2">
              {selectedLesson.title}
            </h2>
            <div className="w-9" /> {/* Spacer for centering */}
          </div>
        </div>

        {/* Lesson Content - Mobile optimized */}
        <div className="bg-white rounded-2xl p-6 shadow-card-hover border-2 border-duolingo-gray-100">
          {selectedLesson.image && (
            <img
              src={selectedLesson.image}
              alt={selectedLesson.title}
              className="w-full h-48 object-cover rounded-xl mb-6"
            />
          )}
          
          <div className="prose prose-lg max-w-none">
            <div 
              className="text-duolingo-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: selectedLesson.content }}
            />
          </div>
          
          {/* Interactive Elements */}
          {selectedLesson.interactiveElements && (
            <div className="mt-8 space-y-8">
              <h3 className="text-2xl font-bold text-duolingo-gray-800 mb-4">Interactive Activities</h3>
              {selectedLesson.interactiveElements.map(element => renderInteractiveElement(element))}
            </div>
          )}

          {/* Complete Lesson Button - Mobile optimized */}
          <div className="mt-8 space-y-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                // Only allow completion if all interactive elements are correct
                if (selectedLesson.interactiveElements && selectedLesson.interactiveElements.length > 0) {
                  if (!areAllInteractiveElementsCorrect()) {
                    alert("Complete all interactive activities correctly before finishing the lesson!");
                    return;
                  }
                }
                
                if (!isLessonCompleted(selectedLesson.id)) {
                  const updatedProgress = {
                    ...user.learningProgress,
                    completedLessons: [...user.learningProgress.completedLessons, selectedLesson.id],
                    totalLessonsCompleted: user.learningProgress.totalLessonsCompleted + 1,
                    pointsFromLearning: user.learningProgress.pointsFromLearning + selectedLesson.pointsReward
                  };

                  const updatedUser = {
                    ...user,
                    learningProgress: updatedProgress,
                    totalScore: user.totalScore + selectedLesson.pointsReward
                  };

                  onUserUpdate(updatedUser);
                  onLearningComplete(selectedLesson.pointsReward);
                  setIsLessonComplete(true);
                  
                  // Auto-exit after completion
                  setTimeout(() => {
                    setSelectedLesson(null);
                  }, 2000);
                } else {
                  // If already completed, just exit
                  setTimeout(() => {
                    setSelectedLesson(null);
                  }, 500);
                }
              }}
              className="w-full bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white px-8 py-4 rounded-2xl font-bold shadow-duolingo hover:shadow-duolingo-hover transition-all"
              disabled={selectedLesson.interactiveElements && selectedLesson.interactiveElements.length > 0 && !areAllInteractiveElementsCorrect()}
            >
              {isLessonCompleted(selectedLesson.id) ? 'Lesson Complete ✓' : `Complete Lesson (+${selectedLesson.pointsReward} points)`}
            </motion.button>
            
            {isLessonComplete && (
              <div className="bg-duolingo-green/10 text-duolingo-green border border-duolingo-green/20 p-4 rounded-xl text-center">
                <p className="font-bold">🎉 Great job! Lesson completed!</p>
              </div>
            )}
            
            {isLessonCompleted(selectedLesson.id) && getNextAvailableLesson(selectedLesson.id) && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSelectedLesson(null);
                  setTimeout(() => {
                    handleStartLesson(getNextAvailableLesson(selectedLesson.id)!);
                  }, 500);
                }}
                className="w-full bg-duolingo-blue text-white px-8 py-4 rounded-2xl font-bold hover:bg-duolingo-blue-dark transition-all flex items-center justify-center space-x-2"
              >
                <span>Continue to Next Lesson</span>
                <ArrowRight className="h-5 w-5" />
              </motion.button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Lesson Content View
  if (selectedLesson && !selectedLesson.quiz) {
    const nextLesson = getNextAvailableLesson(selectedLesson.id);
    
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Lesson Header - Mobile optimized */}
        <div className="bg-white rounded-2xl p-4 shadow-card border-2 border-duolingo-gray-100">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBackToLessons}
              className="p-2 text-duolingo-gray-600 hover:text-duolingo-gray-800 rounded-xl hover:bg-duolingo-gray-100 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <h2 className="text-lg font-bold text-duolingo-gray-800 text-center flex-1 px-2">
              {selectedLesson.title}
            </h2>
            <div className="w-9" /> {/* Spacer for centering */}
          </div>
        </div>

        {/* Lesson Content - Mobile optimized */}
        <div className="bg-white rounded-2xl p-6 shadow-card-hover border-2 border-duolingo-gray-100">
          {selectedLesson.image && (
            <img
              src={selectedLesson.image}
              alt={selectedLesson.title}
              className="w-full h-48 object-cover rounded-xl mb-6"
            />
          )}
          
          <div className="prose prose-lg max-w-none">
            <div 
              className="text-duolingo-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: selectedLesson.content }}
            />
          </div>

          {/* Complete Lesson Button - Mobile optimized */}
          <div className="mt-8 space-y-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                if (!isLessonCompleted(selectedLesson.id)) {
                  const updatedProgress = {
                    ...user.learningProgress,
                    completedLessons: [...user.learningProgress.completedLessons, selectedLesson.id],
                    totalLessonsCompleted: user.learningProgress.totalLessonsCompleted + 1,
                    pointsFromLearning: user.learningProgress.pointsFromLearning + selectedLesson.pointsReward
                  };

                  const updatedUser = {
                    ...user,
                    learningProgress: updatedProgress,
                    totalScore: user.totalScore + selectedLesson.pointsReward
                  };

                  onUserUpdate(updatedUser);
                  onLearningComplete(selectedLesson.pointsReward);
                } else {
                  // If already completed, just exit
                  setTimeout(() => {
                    setSelectedLesson(null);
                  }, 500);
                }
              }}
              className="w-full bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white px-8 py-4 rounded-2xl font-bold shadow-duolingo hover:shadow-duolingo-hover transition-all"
            >
              {isLessonCompleted(selectedLesson.id) ? 'Lesson Complete ✓' : `Complete Lesson (+${selectedLesson.pointsReward} points)`}
            </motion.button>
            
            {isLessonCompleted(selectedLesson.id) && nextLesson && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSelectedLesson(null);
                  setTimeout(() => {
                    handleStartLesson(nextLesson);
                  }, 500);
                }}
                className="w-full bg-duolingo-blue text-white px-8 py-4 rounded-2xl font-bold hover:bg-duolingo-blue-dark transition-all flex items-center justify-center space-x-2"
              >
                <span>Continue to Next Lesson</span>
                <ArrowRight className="h-5 w-5" />
              </motion.button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Module Lessons View
  if (selectedModule) {
    return (
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Module Header - Mobile optimized */}
        <div className="bg-white rounded-2xl p-6 shadow-card border-2 border-duolingo-gray-100">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={handleBackToModules}
              className="p-2 text-duolingo-gray-600 hover:text-duolingo-gray-800 rounded-xl hover:bg-duolingo-gray-100 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-bold text-duolingo-gray-800 text-center flex-1 px-2">
              {selectedModule.title}
            </h2>
            <div className="w-9" /> {/* Spacer for centering */}
          </div>
          
          <p className="text-duolingo-gray-600 text-center mb-4">{selectedModule.description}</p>
          
          {/* Progress Bar */}
          <div className="w-full bg-duolingo-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-duolingo-green to-duolingo-green-dark h-3 rounded-full transition-all duration-500"
              style={{ width: `${getModuleProgress(selectedModule.id)}%` }}
            />
          </div>
          <p className="text-sm text-duolingo-gray-600 text-center mt-2">
            {Math.round(getModuleProgress(selectedModule.id))}% Complete
          </p>
        </div>

        {/* Lessons Grid - Mobile optimized */}
        <div className="grid gap-4">
          {selectedModule.lessons.map((lesson, index) => {
            const isCompleted = isLessonCompleted(lesson.id);
            const isLocked = index > 0 && !isLessonCompleted(selectedModule.lessons[index - 1].id);
            
            return (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={!isLocked ? { scale: 1.02, y: -2 } : {}}
                whileTap={!isLocked ? { scale: 0.98 } : {}}
                onClick={() => !isLocked && handleStartLesson(lesson)}
                className={`bg-white rounded-2xl p-6 shadow-card border-2 transition-all cursor-pointer ${
                  isLocked 
                    ? 'border-duolingo-gray-200 opacity-60 cursor-not-allowed' 
                    : isCompleted
                    ? 'border-duolingo-green hover:shadow-card-hover hover:border-duolingo-green-dark'
                    : 'border-duolingo-gray-100 hover:shadow-card-hover hover:border-duolingo-blue'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-xl flex-shrink-0 ${
                    isLocked 
                      ? 'bg-duolingo-gray-100' 
                      : isCompleted
                      ? 'bg-duolingo-green'
                      : 'bg-duolingo-blue'
                  }`}>
                    {isLocked ? (
                      <div className="h-6 w-6 text-duolingo-gray-400 flex items-center justify-center text-sm">🔒</div>
                    ) : isCompleted ? (
                      <CheckCircle className="h-6 w-6 text-white" />
                    ) : lesson.type === 'quiz' ? (
                      <Target className="h-6 w-6 text-white" />
                    ) : (
                      <BookOpen className="h-6 w-6 text-white" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-duolingo-gray-800 text-lg mb-1">
                      {lesson.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-duolingo-gray-600">
                      <span className="flex items-center space-x-1">
                        <Star className="h-4 w-4" />
                        <span>{lesson.pointsReward} points</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <BookOpen className="h-4 w-4" />
                        <span>{lesson.duration} min</span>
                      </span>
                      <span className="capitalize">{lesson.type}</span>
                    </div>
                    {isCompleted && user.learningProgress.quizScores[lesson.id] && (
                      <div className="mt-1">
                        <span className="text-duolingo-green font-medium text-sm">
                          Score: {Math.round(user.learningProgress.quizScores[lesson.id])}%
                        </span>
                      </div>
                    )}
                    {isLocked && (
                      <div className="mt-1">
                        <span className="text-duolingo-gray-500 text-sm">
                          Complete previous lesson to unlock
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Status Indicator */}
                  <div className="flex-shrink-0">
                    {!isLocked && (
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        isCompleted
                          ? 'bg-duolingo-green/10 text-duolingo-green'
                          : 'bg-duolingo-blue/10 text-duolingo-blue'
                      }`}>
                        {isCompleted ? 'Completed' : 'Start'}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  }

  // Main Learning Modules View
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <div className="text-6xl mb-4">📚</div>
        <h1 className="text-4xl font-bold text-duolingo-gray-800 font-display">
          Learning Center - Trung tâm học tập
        </h1>
        <p className="text-duolingo-gray-600 text-lg">
          Master business and financial skills through fun lessons! 
          <br />
          Học kỹ năng kinh doanh và tài chính qua các bài học thú vị!
        </p>
        <div className="bg-duolingo-green/10 rounded-2xl p-4 inline-block">
          <p className="text-duolingo-green font-bold">
            Current Level: {userLevel} | Cấp độ hiện tại: {userLevel}
          </p>
        </div>
      </motion.div>

      {/* Progress Overview - Mobile optimized */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-duolingo-green/10 to-duolingo-blue/10 rounded-2xl p-6 border-2 border-duolingo-green/20"
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="bg-duolingo-green p-3 rounded-xl mb-2 inline-block">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <p className="text-2xl font-bold text-duolingo-gray-800">{user.learningProgress.totalLessonsCompleted}</p>
            <p className="text-sm text-duolingo-gray-600">Lessons</p>
          </div>
          <div className="text-center">
            <div className="bg-duolingo-blue p-3 rounded-xl mb-2 inline-block">
              <Star className="h-6 w-6 text-white" />
            </div>
            <p className="text-2xl font-bold text-duolingo-gray-800">{user.learningProgress.pointsFromLearning}</p>
            <p className="text-sm text-duolingo-gray-600">Points</p>
          </div>
          <div className="text-center">
            <div className="bg-duolingo-purple p-3 rounded-xl mb-2 inline-block">
              <Trophy className="h-6 w-6 text-white" />
            </div>
            <p className="text-2xl font-bold text-duolingo-gray-800">{user.learningProgress.perfectQuizzes}</p>
            <p className="text-sm text-duolingo-gray-600">Perfect</p>
          </div>
          <div className="text-center">
            <div className="bg-duolingo-orange p-3 rounded-xl mb-2 inline-block">
              <Target className="h-6 w-6 text-white" />
            </div>
            <p className="text-2xl font-bold text-duolingo-gray-800">{user.streakDays}</p>
            <p className="text-sm text-duolingo-gray-600">Streak</p>
          </div>
        </div>
      </motion.div>

      {/* Learning Modules Grid - Mobile optimized */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {learningModules.map((module, index) => {
          const progress = getModuleProgress(module.id);
          const isLocked = module.requiredLevel > userLevel;
          
          return (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 cursor-pointer border-2 ${
                isLocked 
                  ? 'border-gray-300 opacity-60' 
                  : 'border-duolingo-gray-100'
              }`}
              onClick={() => handleModuleSelect(module)}
            >
              {isLocked && (
                <div className="absolute top-4 right-4 bg-gray-500 text-white p-2 rounded-full">
                  🔒
                </div>
              )}
              <div className="relative overflow-hidden rounded-t-2xl">
                <img
                  src={module.image}
                  alt={module.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-lg font-bold">{module.title}</h3>
                  <p className="text-sm opacity-90">{module.lessons.length} lessons</p>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl">{module.icon}</span>
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      isLocked 
                        ? 'bg-gray-200 text-gray-600' 
                        : 'bg-duolingo-green/10 text-duolingo-green'
                    }`}>
                      {module.difficulty}
                    </span>
                    <span className="bg-duolingo-blue/10 text-duolingo-blue px-2 py-1 rounded-full text-xs font-bold">
                      Level {module.requiredLevel}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-duolingo-gray-800 mb-2 font-display">
                  {module.title}
                </h3>
                <p className="text-duolingo-gray-600 mb-4 text-sm">
                  {module.description}
                </p>
                {isLocked && (
                  <div className="bg-gray-100 rounded-lg p-3 mb-4">
                    <p className="text-gray-600 text-sm font-medium">
                      🔒 Unlock at Level {module.requiredLevel}
                      <br />
                      Mở khóa ở cấp độ {module.requiredLevel}
                    </p>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-duolingo-gray-500 text-sm">
                    {module.lessons.length} lessons
                  </span>
                  <span className="text-duolingo-green font-bold text-sm">
                    +{module.pointsReward} points
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Learning;