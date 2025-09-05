import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Gamepad2, Trophy, Star, Clock, Zap, Target, Brain, 
  Puzzle, TrendingUp, Users, Lightbulb, Award, Gift,
  Play, Pause, RotateCcw, CheckCircle, X, Timer,
  Coins, Crown, Medal, Sparkles
} from 'lucide-react';
import { User, LearningGame, GameScore, SkillPoints } from '../types';
import { tokenManager } from '../utils/tokenSystem';

interface LearningGamesProps {
  user: User;
  onUserUpdate: (user: User) => void;
  onTokenEarn: (amount: number, source: string) => void;
}

// Memory Card Game Component
const MemoryCardGame: React.FC<{
  gameData: any;
  onComplete: (score: number, time: number) => void;
  onClose: () => void;
}> = ({ gameData, onComplete, onClose }) => {
  const [cards, setCards] = useState<any[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedCards, setMatchedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [timeLeft, setTimeLeft] = useState(gameData.timeLimit || 120);
  const [gameStarted, setGameStarted] = useState(false);

  useEffect(() => {
    // Initialize cards
    const concepts = gameData.concepts || [
      { term: 'MVP', definition: 'Minimum Viable Product' },
      { term: 'ROI', definition: 'Return on Investment' },
      { term: 'B2B', definition: 'Business to Business' },
      { term: 'KPI', definition: 'Key Performance Indicator' },
      { term: 'SaaS', definition: 'Software as a Service' },
      { term: 'CAC', definition: 'Customer Acquisition Cost' }
    ];

    const gameCards = [];
    concepts.forEach((concept, index) => {
      gameCards.push({ id: index * 2, type: 'term', content: concept.term, match: index });
      gameCards.push({ id: index * 2 + 1, type: 'definition', content: concept.definition, match: index });
    });

    setCards(gameCards.sort(() => Math.random() - 0.5));
  }, [gameData]);

  useEffect(() => {
    if (gameStarted && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      handleGameEnd();
    }
  }, [timeLeft, gameStarted]);

  useEffect(() => {
    if (matchedCards.length === cards.length && cards.length > 0) {
      handleGameEnd();
    }
  }, [matchedCards, cards]);

  const handleCardClick = (cardIndex: number) => {
    if (!gameStarted) setGameStarted(true);
    if (flippedCards.length === 2 || flippedCards.includes(cardIndex) || matchedCards.includes(cardIndex)) {
      return;
    }

    const newFlipped = [...flippedCards, cardIndex];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      const [first, second] = newFlipped;
      
      if (cards[first].match === cards[second].match) {
        setMatchedCards([...matchedCards, first, second]);
        setFlippedCards([]);
      } else {
        setTimeout(() => setFlippedCards([]), 1000);
      }
    }
  };

  const handleGameEnd = () => {
    const timeUsed = (gameData.timeLimit || 120) - timeLeft;
    const score = Math.max(0, 1000 - (moves * 10) - (timeUsed * 2) + (matchedCards.length * 50));
    onComplete(score, timeUsed);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Game Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-2xl font-bold text-duolingo-gray-800">Business Memory Match</h3>
            <p className="text-duolingo-gray-600">Match business terms with their definitions</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-duolingo-gray-100 rounded-xl">
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Game Stats */}
        <div className="flex justify-between items-center mb-6 bg-duolingo-gray-50 rounded-2xl p-4">
          <div className="flex items-center space-x-2">
            <Timer className="h-5 w-5 text-duolingo-blue" />
            <span className="font-bold">{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Target className="h-5 w-5 text-duolingo-green" />
            <span className="font-bold">Moves: {moves}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Trophy className="h-5 w-5 text-duolingo-yellow" />
            <span className="font-bold">Matched: {matchedCards.length / 2}/{cards.length / 2}</span>
          </div>
        </div>

        {/* Game Board */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCardClick(index)}
              className={`aspect-square rounded-2xl cursor-pointer flex items-center justify-center text-center p-4 font-bold text-sm transition-all ${
                flippedCards.includes(index) || matchedCards.includes(index)
                  ? matchedCards.includes(index)
                    ? 'bg-duolingo-green text-white'
                    : card.type === 'term'
                    ? 'bg-duolingo-blue text-white'
                    : 'bg-duolingo-purple text-white'
                  : 'bg-duolingo-gray-200 hover:bg-duolingo-gray-300'
              }`}
            >
              {flippedCards.includes(index) || matchedCards.includes(index) ? (
                <span className="break-words">{card.content}</span>
              ) : (
                <Brain className="h-8 w-8 text-duolingo-gray-500" />
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

// Business Puzzle Game Component
const BusinessPuzzleGame: React.FC<{
  gameData: any;
  onComplete: (score: number, time: number) => void;
  onClose: () => void;
}> = ({ gameData, onComplete, onClose }) => {
  const [puzzle, setPuzzle] = useState<string[]>([]);
  const [solution, setSolution] = useState<string[]>([]);
  const [currentWord, setCurrentWord] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(gameData.timeLimit || 180);
  const [hints, setHints] = useState(3);

  useEffect(() => {
    // Initialize puzzle
    const words = gameData.words || [
      'ENTREPRENEUR', 'INNOVATION', 'MARKETING', 'STRATEGY', 'REVENUE',
      'CUSTOMER', 'PRODUCT', 'BUSINESS', 'STARTUP', 'INVESTMENT'
    ];
    setPuzzle(words);
    setSolution(new Array(words.length).fill(''));
  }, [gameData]);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      handleGameEnd();
    }
  }, [timeLeft]);

  const handleWordSubmit = (wordIndex: number) => {
    if (currentWord.toUpperCase() === puzzle[wordIndex]) {
      const newSolution = [...solution];
      newSolution[wordIndex] = currentWord.toUpperCase();
      setSolution(newSolution);
      setScore(score + currentWord.length * 10);
      setCurrentWord('');

      if (newSolution.every(word => word !== '')) {
        handleGameEnd();
      }
    }
  };

  const useHint = (wordIndex: number) => {
    if (hints > 0 && solution[wordIndex] === '') {
      const word = puzzle[wordIndex];
      const revealedLetters = Math.ceil(word.length / 3);
      const hint = word.substring(0, revealedLetters) + '_'.repeat(word.length - revealedLetters);
      setCurrentWord(hint);
      setHints(hints - 1);
    }
  };

  const handleGameEnd = () => {
    const timeUsed = (gameData.timeLimit || 180) - timeLeft;
    const finalScore = score + (timeLeft * 5) + (hints * 50);
    onComplete(finalScore, timeUsed);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Game Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-2xl font-bold text-duolingo-gray-800">Business Word Puzzle</h3>
            <p className="text-duolingo-gray-600">Solve business-related words</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-duolingo-gray-100 rounded-xl">
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Game Stats */}
        <div className="flex justify-between items-center mb-6 bg-duolingo-gray-50 rounded-2xl p-4">
          <div className="flex items-center space-x-2">
            <Timer className="h-5 w-5 text-duolingo-blue" />
            <span className="font-bold">{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Star className="h-5 w-5 text-duolingo-yellow" />
            <span className="font-bold">Score: {score}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Lightbulb className="h-5 w-5 text-duolingo-orange" />
            <span className="font-bold">Hints: {hints}</span>
          </div>
        </div>

        {/* Input Area */}
        <div className="mb-6">
          <input
            type="text"
            value={currentWord}
            onChange={(e) => setCurrentWord(e.target.value.toUpperCase())}
            placeholder="Type your answer..."
            className="w-full px-4 py-3 rounded-2xl border-2 border-duolingo-gray-200 focus:border-duolingo-green text-center text-xl font-bold"
          />
        </div>

        {/* Puzzle Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {puzzle.map((word, index) => (
            <div key={index} className="bg-duolingo-gray-50 rounded-2xl p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-duolingo-gray-600">Word {index + 1} ({word.length} letters)</span>
                <button
                  onClick={() => useHint(index)}
                  disabled={hints === 0 || solution[index] !== ''}
                  className="text-duolingo-orange hover:text-duolingo-orange-dark disabled:opacity-50"
                >
                  <Lightbulb className="h-4 w-4" />
                </button>
              </div>
              <div className="flex space-x-1 mb-3">
                {word.split('').map((letter, letterIndex) => (
                  <div
                    key={letterIndex}
                    className={`w-8 h-8 border-2 rounded flex items-center justify-center font-bold ${
                      solution[index] !== '' ? 'bg-duolingo-green text-white border-duolingo-green' : 'border-duolingo-gray-300'
                    }`}
                  >
                    {solution[index] !== '' ? letter : ''}
                  </div>
                ))}
              </div>
              <button
                onClick={() => handleWordSubmit(index)}
                disabled={solution[index] !== '' || currentWord === ''}
                className="w-full py-2 bg-duolingo-blue text-white rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-duolingo-blue-dark"
              >
                {solution[index] !== '' ? 'Solved!' : 'Submit'}
              </button>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

// Market Simulation Game Component
const MarketSimulationGame: React.FC<{
  gameData: any;
  onComplete: (score: number, time: number) => void;
  onClose: () => void;
}> = ({ gameData, onComplete, onClose }) => {
  const [money, setMoney] = useState(10000);
  const [products, setProducts] = useState<any[]>([]);
  const [marketTrends, setMarketTrends] = useState<any[]>([]);
  const [round, setRound] = useState(1);
  const [timeLeft, setTimeLeft] = useState(gameData.timeLimit || 300);
  const [gameLog, setGameLog] = useState<string[]>([]);

  useEffect(() => {
    // Initialize game
    const initialProducts = [
      { id: 1, name: 'Tech Gadget', cost: 1000, price: 1500, demand: 0.7, trend: 'stable' },
      { id: 2, name: 'Eco Product', cost: 800, price: 1200, demand: 0.8, trend: 'rising' },
      { id: 3, name: 'Fashion Item', cost: 500, price: 900, demand: 0.6, trend: 'falling' },
      { id: 4, name: 'Health Supplement', cost: 300, price: 600, demand: 0.9, trend: 'rising' }
    ];
    setProducts(initialProducts);
    
    generateMarketTrends();
  }, []);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      handleGameEnd();
    }
  }, [timeLeft]);

  const generateMarketTrends = () => {
    const trends = [
      { event: 'Tech boom increases gadget demand', effect: { productId: 1, demandChange: 0.2 } },
      { event: 'Environmental awareness rises', effect: { productId: 2, demandChange: 0.3 } },
      { event: 'Economic downturn affects luxury items', effect: { productId: 3, demandChange: -0.2 } },
      { event: 'Health trend boosts supplement sales', effect: { productId: 4, demandChange: 0.25 } }
    ];
    setMarketTrends(trends);
  };

  const buyProduct = (productId: number, quantity: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const totalCost = product.cost * quantity;
    if (money >= totalCost) {
      setMoney(money - totalCost);
      
      // Simulate sales
      const salesQuantity = Math.floor(quantity * product.demand * (0.8 + Math.random() * 0.4));
      const revenue = salesQuantity * product.price;
      
      setTimeout(() => {
        setMoney(prev => prev + revenue);
        const profit = revenue - totalCost;
        const logEntry = `Sold ${salesQuantity}/${quantity} ${product.name}. Profit: $${profit}`;
        setGameLog(prev => [...prev, logEntry]);
      }, 2000);
    }
  };

  const handleGameEnd = () => {
    const finalScore = money - 10000; // Profit made
    const timeUsed = (gameData.timeLimit || 300) - timeLeft;
    onComplete(Math.max(0, finalScore), timeUsed);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl p-6 max-w-6xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Game Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-2xl font-bold text-duolingo-gray-800">Market Simulation</h3>
            <p className="text-duolingo-gray-600">Buy and sell products to maximize profit</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-duolingo-gray-100 rounded-xl">
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Game Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-duolingo-green/10 rounded-2xl p-4 text-center">
            <Coins className="h-6 w-6 text-duolingo-green mx-auto mb-2" />
            <div className="text-2xl font-bold text-duolingo-green">${money.toLocaleString()}</div>
            <div className="text-sm text-duolingo-gray-600">Available Money</div>
          </div>
          <div className="bg-duolingo-blue/10 rounded-2xl p-4 text-center">
            <Timer className="h-6 w-6 text-duolingo-blue mx-auto mb-2" />
            <div className="text-2xl font-bold text-duolingo-blue">
              {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
            </div>
            <div className="text-sm text-duolingo-gray-600">Time Left</div>
          </div>
          <div className="bg-duolingo-purple/10 rounded-2xl p-4 text-center">
            <TrendingUp className="h-6 w-6 text-duolingo-purple mx-auto mb-2" />
            <div className="text-2xl font-bold text-duolingo-purple">Round {round}</div>
            <div className="text-sm text-duolingo-gray-600">Current Round</div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {products.map(product => (
            <div key={product.id} className="bg-duolingo-gray-50 rounded-2xl p-4">
              <h4 className="font-bold text-duolingo-gray-800 mb-2">{product.name}</h4>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span>Cost:</span>
                  <span className="font-bold">${product.cost}</span>
                </div>
                <div className="flex justify-between">
                  <span>Sell Price:</span>
                  <span className="font-bold text-duolingo-green">${product.price}</span>
                </div>
                <div className="flex justify-between">
                  <span>Demand:</span>
                  <span className={`font-bold ${
                    product.demand > 0.8 ? 'text-duolingo-green' : 
                    product.demand > 0.6 ? 'text-duolingo-yellow' : 'text-duolingo-red'
                  }`}>
                    {(product.demand * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => buyProduct(product.id, 1)}
                  disabled={money < product.cost}
                  className="flex-1 py-2 bg-duolingo-blue text-white rounded-xl font-bold disabled:opacity-50"
                >
                  Buy 1
                </button>
                <button
                  onClick={() => buyProduct(product.id, 5)}
                  disabled={money < product.cost * 5}
                  className="flex-1 py-2 bg-duolingo-green text-white rounded-xl font-bold disabled:opacity-50"
                >
                  Buy 5
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Game Log */}
        <div className="bg-duolingo-gray-50 rounded-2xl p-4">
          <h4 className="font-bold text-duolingo-gray-800 mb-2">Transaction Log</h4>
          <div className="max-h-32 overflow-y-auto space-y-1">
            {gameLog.map((entry, index) => (
              <div key={index} className="text-sm text-duolingo-gray-600">
                {entry}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// Main Learning Games Component
const LearningGames: React.FC<LearningGamesProps> = ({ user, onUserUpdate, onTokenEarn }) => {
  const [selectedGame, setSelectedGame] = useState<LearningGame | null>(null);
  const [showGameModal, setShowGameModal] = useState(false);
  const [gameResults, setGameResults] = useState<any>(null);
  const [showResults, setShowResults] = useState(false);

  const games: LearningGame[] = [
    {
      id: 'memory_match',
      name: 'Business Memory Match',
      description: 'Match business terms with their definitions',
      category: 'business',
      difficulty: 'beginner',
      type: 'memory',
      icon: '🧠',
      thumbnail: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400',
      estimatedTime: 5,
      maxScore: 1000,
      tokenReward: 15,
      xpReward: 100,
      skillPoints: { business: 10, communication: 5 },
      unlockRequirements: { level: 1 },
      gameData: { timeLimit: 120 },
      leaderboard: []
    },
    {
      id: 'word_puzzle',
      name: 'Business Word Puzzle',
      description: 'Solve business-related word puzzles',
      category: 'business',
      difficulty: 'intermediate',
      type: 'puzzle',
      icon: '🧩',
      thumbnail: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400',
      estimatedTime: 8,
      maxScore: 2000,
      tokenReward: 25,
      xpReward: 150,
      skillPoints: { business: 15, creativity: 10 },
      unlockRequirements: { level: 2 },
      gameData: { timeLimit: 180 },
      leaderboard: []
    },
    {
      id: 'market_sim',
      name: 'Market Simulation',
      description: 'Buy and sell products in a virtual market',
      category: 'finance',
      difficulty: 'advanced',
      type: 'simulation',
      icon: '📈',
      thumbnail: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400',
      estimatedTime: 12,
      maxScore: 5000,
      tokenReward: 40,
      xpReward: 250,
      skillPoints: { finance: 20, analytics: 15, business: 10 },
      unlockRequirements: { level: 3 },
      gameData: { timeLimit: 300 },
      leaderboard: []
    }
  ];

  const handleGameComplete = async (score: number, completionTime: number) => {
    if (!selectedGame) return;

    // Calculate rewards
    const baseTokens = selectedGame.tokenReward;
    const performanceMultiplier = Math.min(score / selectedGame.maxScore, 1.5);
    const timeBonus = Math.max(0, 1 - (completionTime / (selectedGame.gameData.timeLimit || 300)));
    
    const finalTokens = Math.round(baseTokens * performanceMultiplier * (1 + timeBonus));
    const finalXP = Math.round(selectedGame.xpReward * performanceMultiplier);

    // Update user progress
    const updatedUser = {
      ...user,
      aiTokens: user.aiTokens + finalTokens,
      gamificationStats: {
        ...user.gamificationStats,
        totalXP: user.gamificationStats.totalXP + finalXP,
        completedChallenges: user.gamificationStats.completedChallenges + 1
      },
      learningProgress: {
        ...user.learningProgress,
        gameScores: {
          ...user.learningProgress.gameScores,
          [selectedGame.id]: Math.max(user.learningProgress.gameScores[selectedGame.id] || 0, score)
        },
        unlockedGames: [...new Set([...user.learningProgress.unlockedGames, selectedGame.id])]
      }
    };

    // Update skill points
    Object.entries(selectedGame.skillPoints).forEach(([skill, points]) => {
      updatedUser.skillPoints[skill as keyof SkillPoints] += points;
    });

    setGameResults({
      game: selectedGame,
      score,
      completionTime,
      tokensEarned: finalTokens,
      xpEarned: finalXP,
      skillPointsEarned: selectedGame.skillPoints
    });

    onUserUpdate(updatedUser);
    onTokenEarn(finalTokens, `game_${selectedGame.id}`);
    setShowGameModal(false);
    setShowResults(true);
  };

  const canPlayGame = (game: LearningGame): boolean => {
    if (game.unlockRequirements.level && user.level < game.unlockRequirements.level) {
      return false;
    }
    return true;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-duolingo-green bg-duolingo-green/10';
      case 'intermediate': return 'text-duolingo-yellow bg-duolingo-yellow/10';
      case 'advanced': return 'text-duolingo-red bg-duolingo-red/10';
      case 'expert': return 'text-duolingo-purple bg-duolingo-purple/10';
      default: return 'text-duolingo-gray-600 bg-duolingo-gray-100';
    }
  };

  const renderGameModal = () => {
    if (!selectedGame) return null;

    switch (selectedGame.type) {
      case 'memory':
        return (
          <MemoryCardGame
            gameData={selectedGame.gameData}
            onComplete={handleGameComplete}
            onClose={() => setShowGameModal(false)}
          />
        );
      case 'puzzle':
        return (
          <BusinessPuzzleGame
            gameData={selectedGame.gameData}
            onComplete={handleGameComplete}
            onClose={() => setShowGameModal(false)}
          />
        );
      case 'simulation':
        return (
          <MarketSimulationGame
            gameData={selectedGame.gameData}
            onComplete={handleGameComplete}
            onClose={() => setShowGameModal(false)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <div className="text-6xl mb-4">🎮</div>
        <h1 className="text-4xl font-bold text-duolingo-gray-800 font-display">Learning Games</h1>
        <p className="text-duolingo-gray-600 text-lg">
          Learn business skills through fun and interactive games
        </p>
      </motion.div>

      {/* User Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-duolingo-green/10 to-duolingo-blue/10 rounded-2xl p-6"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="bg-duolingo-green/20 p-3 rounded-full w-fit mx-auto mb-2">
              <Coins className="h-6 w-6 text-duolingo-green" />
            </div>
            <div className="text-2xl font-bold text-duolingo-gray-800">{user.aiTokens}</div>
            <div className="text-sm text-duolingo-gray-600">Tokens</div>
          </div>
          <div className="text-center">
            <div className="bg-duolingo-blue/20 p-3 rounded-full w-fit mx-auto mb-2">
              <Star className="h-6 w-6 text-duolingo-blue" />
            </div>
            <div className="text-2xl font-bold text-duolingo-gray-800">{user.gamificationStats?.totalXP || 0}</div>
            <div className="text-sm text-duolingo-gray-600">Total XP</div>
          </div>
          <div className="text-center">
            <div className="bg-duolingo-purple/20 p-3 rounded-full w-fit mx-auto mb-2">
              <Trophy className="h-6 w-6 text-duolingo-purple" />
            </div>
            <div className="text-2xl font-bold text-duolingo-gray-800">{user.gamificationStats?.completedChallenges || 0}</div>
            <div className="text-sm text-duolingo-gray-600">Games Completed</div>
          </div>
          <div className="text-center">
            <div className="bg-duolingo-yellow/20 p-3 rounded-full w-fit mx-auto mb-2">
              <Crown className="h-6 w-6 text-duolingo-yellow" />
            </div>
            <div className="text-2xl font-bold text-duolingo-gray-800">{user.level}</div>
            <div className="text-sm text-duolingo-gray-600">Level</div>
          </div>
        </div>
      </motion.div>

      {/* Games Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game, index) => {
          const isUnlocked = canPlayGame(game);
          const bestScore = user.learningProgress?.gameScores?.[game.id] || 0;
          
          return (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden ${
                isUnlocked ? 'hover:shadow-xl cursor-pointer' : 'opacity-60'
              } transition-all duration-300`}
              onClick={() => {
                if (isUnlocked) {
                  setSelectedGame(game);
                  setShowGameModal(true);
                }
              }}
            >
              <div className="relative h-48">
                <img
                  src={game.thumbnail}
                  alt={game.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-bold ${getDifficultyColor(game.difficulty)}`}>
                    {game.difficulty}
                  </span>
                </div>
                <div className="absolute top-4 right-4 text-4xl">
                  {game.icon}
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white mb-1">{game.name}</h3>
                  <p className="text-sm text-gray-200">{game.description}</p>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4 text-duolingo-gray-500" />
                    <span>{game.estimatedTime} min</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Trophy className="h-4 w-4 text-duolingo-yellow" />
                    <span>{game.maxScore}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Coins className="h-4 w-4 text-duolingo-green" />
                      <span className="font-bold text-duolingo-green">{game.tokenReward}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-duolingo-blue" />
                      <span className="font-bold text-duolingo-blue">{game.xpReward}</span>
                    </div>
                  </div>
                  {bestScore > 0 && (
                    <div className="flex items-center space-x-1">
                      <Medal className="h-4 w-4 text-duolingo-purple" />
                      <span className="font-bold text-duolingo-purple">{bestScore}</span>
                    </div>
                  )}
                </div>

                {!isUnlocked && (
                  <div className="text-center text-sm text-duolingo-red">
                    Requires Level {game.unlockRequirements.level}
                  </div>
                )}

                <motion.button
                  whileHover={{ scale: isUnlocked ? 1.05 : 1 }}
                  whileTap={{ scale: isUnlocked ? 0.95 : 1 }}
                  disabled={!isUnlocked}
                  className={`w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center space-x-2 ${
                    isUnlocked
                      ? 'bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white shadow-duolingo hover:shadow-duolingo-hover'
                      : 'bg-duolingo-gray-200 text-duolingo-gray-500 cursor-not-allowed'
                  }`}
                >
                  <Play className="h-5 w-5" />
                  <span>{isUnlocked ? 'Play Game' : 'Locked'}</span>
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Game Modal */}
      <AnimatePresence>
        {showGameModal && renderGameModal()}
      </AnimatePresence>

      {/* Results Modal */}
      <AnimatePresence>
        {showResults && gameResults && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowResults(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring' }}
                className="text-6xl mb-4"
              >
                🎉
              </motion.div>

              <h3 className="text-2xl font-bold text-duolingo-gray-800 mb-2">Game Complete!</h3>
              <p className="text-duolingo-gray-600 mb-6">{gameResults.game.name}</p>

              <div className="space-y-4 mb-6">
                <div className="bg-duolingo-gray-50 rounded-2xl p-4">
                  <div className="text-3xl font-bold text-duolingo-green mb-1">{gameResults.score}</div>
                  <div className="text-sm text-duolingo-gray-600">Final Score</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-duolingo-green/10 rounded-xl p-3">
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      <Coins className="h-4 w-4 text-duolingo-green" />
                      <span className="font-bold text-duolingo-green">{gameResults.tokensEarned}</span>
                    </div>
                    <div className="text-xs text-duolingo-gray-600">Tokens Earned</div>
                  </div>
                  <div className="bg-duolingo-blue/10 rounded-xl p-3">
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      <Star className="h-4 w-4 text-duolingo-blue" />
                      <span className="font-bold text-duolingo-blue">{gameResults.xpEarned}</span>
                    </div>
                    <div className="text-xs text-duolingo-gray-600">XP Earned</div>
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowResults(false)}
                className="w-full bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white py-3 rounded-2xl font-bold shadow-duolingo hover:shadow-duolingo-hover transition-all"
              >
                Continue Learning
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LearningGames;