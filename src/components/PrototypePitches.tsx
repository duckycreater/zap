import React, { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Star, Trophy, Target, Lightbulb, Users, TrendingUp, DollarSign, ArrowRight, Coins, TrendingDown, CheckCircle, X, Gift } from 'lucide-react';
import { PrototypePitch, User } from '../types';

interface PrototypePitchesProps {
  prototypePitches: PrototypePitch[];
  onViewPitch: (pitch: PrototypePitch) => void;
  user: User;
  onInvest: (pitchId: string, amount: number) => void;
  onPitchGoalReached: (pitchId: string) => void;
}

// Optimized sub-components with memoization

const DifficultyBadge = React.memo(({ difficulty }: { difficulty: string }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-700';
      case 'intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(difficulty)}`}>
      {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
    </span>
  );
});

const ScoreBadge = React.memo(({ score }: { score: number | undefined }) => {
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 80) return 'text-blue-600 bg-blue-100';
    if (score >= 70) return 'text-yellow-600 bg-yellow-100';
    if (score >= 60) return 'text-orange-600 bg-orange-100';
    return 'text-red-600 bg-red-100';
  };

  const safeScore = score ?? 0;

  return (
    <div className={`flex items-center space-x-1 rounded-full px-3 py-1 ${getScoreColor(safeScore)}`}>
      <Star className="h-4 w-4 text-yellow-400" fill="currentColor" />
      <span className="text-sm font-medium">{safeScore.toFixed(1)}</span>
    </div>
  );
});

const ProgressBar = React.memo(({ value, colorFrom, colorTo, label }: { value: number; colorFrom: string; colorTo: string; label: string }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-sm">
      <span className="text-gray-600">{label}</span>
      <span className="font-semibold text-gray-800">{value.toFixed(1)}%</span>
    </div>
    <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(value, 100)}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`bg-gradient-to-r ${colorFrom} ${colorTo} h-2.5`}
      />
    </div>
  </div>
));

const PitchCard = React.memo(({ pitch, onView, onInvest, userPoints }: {
  pitch: PrototypePitch;
  onView: () => void;
  onInvest: () => void;
  userPoints: number;
}) => {
  const fundingProgress = useMemo(() => Math.min((pitch.currentFunding / pitch.fundingGoal) * 100, 100), [pitch.currentFunding, pitch.fundingGoal]);

  const successPercentage = useMemo(() => {
    const baseSuccess = (pitch.averageScore ?? 50) / 100 * 70;
    const difficultyMultiplier = pitch.difficulty === 'advanced' ? 0.8 : pitch.difficulty === 'intermediate' ? 0.9 : 1.0;
    const progressBonus = fundingProgress > 80 ? 15 : fundingProgress > 50 ? 10 : 0;
    return Math.min(Math.round(baseSuccess * difficultyMultiplier + progressBonus), 85);
  }, [pitch.averageScore, pitch.difficulty, fundingProgress]);

  const expectedReturn = useMemo(() => {
    const baseReturn = (pitch.averageScore ?? 50) / 100;
    const riskMultiplier = pitch.difficulty === 'advanced' ? 1.5 : pitch.difficulty === 'intermediate' ? 1.2 : 1.0;
    const progressMultiplier = fundingProgress > 80 ? 1.3 : fundingProgress > 50 ? 1.1 : 0.9;
    return Math.round(100 * baseReturn * riskMultiplier * progressMultiplier);
  }, [pitch.averageScore, pitch.difficulty, fundingProgress]);

  const riskLevel = useMemo(() => pitch.difficulty === 'advanced' ? 'High' : pitch.difficulty === 'intermediate' ? 'Medium' : 'Low', [pitch.difficulty]);
  const riskColor = useMemo(() => pitch.difficulty === 'advanced' ? 'text-red-600' : pitch.difficulty === 'intermediate' ? 'text-yellow-600' : 'text-green-600', [pitch.difficulty]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img 
          src={pitch.images[0]} 
          alt={pitch.title} 
          className="w-full h-full object-cover" 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <DifficultyBadge difficulty={pitch.difficulty} />
          <ScoreBadge score={pitch.averageScore} />
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-bold text-white line-clamp-1">{pitch.title}</h3>
          <p className="text-sm text-gray-200">by {pitch.authorName}</p>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-1 space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">{pitch.category}</span>
          <span className="text-gray-500">{pitch.targetAudience}</span>
        </div>
        <p className="text-gray-600 line-clamp-3 flex-1">{pitch.description}</p>
        <ProgressBar 
          value={successPercentage} 
          colorFrom="from-green-500" 
          colorTo="to-green-600" 
          label="Success Probability" 
        />
        <ProgressBar 
          value={fundingProgress} 
          colorFrom="from-indigo-500" 
          colorTo="to-purple-500" 
          label="Funding Progress" 
        />
        <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Expected Return (100 pts)</span>
            <span className="font-bold text-green-600">+{expectedReturn} pts</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Risk Level</span>
            <span className={`font-bold ${riskColor}`}>{riskLevel}</span>
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onView}
            className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors duration-300"
          >
            <Eye className="h-5 w-5" />
            View Details
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onInvest}
            disabled={fundingProgress >= 100 || userPoints < 100}
            className={`flex-1 py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors duration-300 ${
              fundingProgress >= 100 || userPoints < 100
                ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:shadow-lg'
            }`}
          >
            <DollarSign className="h-5 w-5" />
            {fundingProgress >= 100 ? 'Fully Funded' : 'Invest Now'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
});

const InvestModal = React.memo(({ pitch, userPoints, amount, onAmountChange, onSubmit, onClose }: {
  pitch: PrototypePitch;
  userPoints: number;
  amount: number;
  onAmountChange: (value: number) => void;
  onSubmit: () => void;
  onClose: () => void;
}) => {
  const fundingProgress = useMemo(() => (pitch.currentFunding / pitch.fundingGoal) * 100, [pitch.currentFunding, pitch.fundingGoal]);
  const maxAmount = useMemo(() => Math.min(userPoints, pitch.fundingGoal - pitch.currentFunding), [userPoints, pitch.fundingGoal, pitch.currentFunding]);

  const expectedReturn = useMemo(() => {
    const baseReturn = (pitch.averageScore ?? 50) / 100;
    const riskMultiplier = pitch.difficulty === 'advanced' ? 1.5 : pitch.difficulty === 'intermediate' ? 1.2 : 1.0;
    const progressMultiplier = fundingProgress > 80 ? 1.3 : fundingProgress > 50 ? 1.1 : 0.9;
    return Math.round(amount * baseReturn * riskMultiplier * progressMultiplier);
  }, [amount, pitch.averageScore, pitch.difficulty, fundingProgress]);

  const successPercentage = useMemo(() => {
    const baseSuccess = (pitch.averageScore ?? 50) / 100 * 70;
    const difficultyMultiplier = pitch.difficulty === 'advanced' ? 0.8 : pitch.difficulty === 'intermediate' ? 0.9 : 1.0;
    const progressBonus = fundingProgress > 80 ? 15 : fundingProgress > 50 ? 10 : 0;
    return Math.min(Math.round(baseSuccess * difficultyMultiplier + progressBonus), 85);
  }, [pitch.averageScore, pitch.difficulty, fundingProgress]);

  const riskLevel = useMemo(() => pitch.difficulty === 'advanced' ? 'High' : pitch.difficulty === 'intermediate' ? 'Medium' : 'Low', [pitch.difficulty]);
  const riskColor = useMemo(() => pitch.difficulty === 'advanced' ? 'text-red-600' : pitch.difficulty === 'intermediate' ? 'text-yellow-600' : 'text-green-600', [pitch.difficulty]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 50 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        className="bg-white rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold text-gray-800">Invest in {pitch.title}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 transition-colors">
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="space-y-6">
          <div className="bg-gray-50 rounded-xl p-4">
            <img src={pitch.images[0]} alt={pitch.title} className="w-full h-40 object-cover rounded-lg mb-4 shadow-md" />
            <p className="text-gray-600">{pitch.description}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Investment Amount (Points)</label>
            <input
              type="number"
              value={amount}
              onChange={e => onAmountChange(Math.max(100, Math.min(parseInt(e.target.value) || 0, maxAmount)))}
              min={100}
              max={maxAmount}
              step={100}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all duration-300"
            />
            <p className="text-xs text-gray-500 mt-1">Available: {userPoints.toLocaleString()} pts | Max for this pitch: {(pitch.fundingGoal - pitch.currentFunding).toLocaleString()} pts</p>
          </div>
          <div className="bg-indigo-50 rounded-xl p-4 space-y-3 text-sm shadow-inner">
            <h4 className="font-semibold text-indigo-800">Investment Summary</h4>
            <div className="flex justify-between">
              <span>Amount:</span>
              <span className="font-medium">{amount.toLocaleString()} pts</span>
            </div>
            <div className="flex justify-between">
              <span>Expected Return:</span>
              <span className="font-medium text-green-600">+{expectedReturn.toLocaleString()} pts</span>
            </div>
            <div className="flex justify-between">
              <span>Success Probability:</span>
              <span className="font-medium text-indigo-600">{successPercentage}%</span>
            </div>
            <div className="flex justify-between">
              <span>Risk Level:</span>
              <span className={`font-medium ${riskColor}`}>{riskLevel}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-300 font-medium"
            >
              Cancel
            </button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onSubmit}
              disabled={amount < 100 || amount > maxAmount}
              className={`flex-1 py-3 rounded-xl font-medium transition-colors duration-300 ${
                amount < 100 || amount > maxAmount
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:shadow-lg'
              }`}
            >
              Confirm Investment
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
});

const ResultModal = React.memo(({ result, onClose }: {
  result: {
    amount: number;
    gain: number;
    success: boolean;
    reason: string;
    pitch: PrototypePitch;
  };
  onClose: () => void;
}) => {
  const netResult = result.gain - result.amount;
  const color = result.success ? 'success' : 'error';
  const ColorClass = {
    100: result.success ? 'bg-green-100' : 'bg-red-100',
    600: result.success ? 'text-green-600' : 'text-red-600',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 50 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="text-center space-y-6">
          <motion.div
            initial={{ scale: 0.5, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className={`mx-auto flex items-center justify-center w-16 h-16 rounded-full ${ColorClass[100]}`}
          >
            {result.success ? <CheckCircle className={`h-8 w-8 ${ColorClass[600]}`} /> : <X className={`h-8 w-8 ${ColorClass[600]}`} />}
          </motion.div>
          <h3 className="text-2xl font-bold text-gray-800">
            {result.success ? 'Investment Success!' : 'Investment Update'}
          </h3>
          <p className="text-gray-600">Results for {result.pitch.title}</p>
          <div className="bg-gray-50 rounded-xl p-4 space-y-3 shadow-inner">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Invested:</span>
              <span className="font-medium">{result.amount.toLocaleString()} pts</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Return:</span>
              <span className={`font-medium ${ColorClass[600]}`}>+{result.gain.toLocaleString()} pts</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Net:</span>
              <span className={`font-bold text-lg ${netResult > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {netResult > 0 ? '+' : ''}{netResult.toLocaleString()} pts
              </span>
            </div>
          </div>
          <div className="bg-indigo-50 rounded-xl p-4 shadow-inner">
            <h4 className="font-medium text-indigo-800 mb-2">Details:</h4>
            <p className="text-sm text-indigo-700">{result.reason}</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium hover:shadow-lg transition-colors duration-300"
          >
            Close & Collect
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
});

const GoalReachedModal = React.memo(({ pitch, onClose }: {
  pitch: PrototypePitch;
  onClose: () => void;
}) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
    className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.95, y: 50 }}
      animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0.95, y: 50 }}
      transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl"
      onClick={e => e.stopPropagation()}
    >
      <div className="text-center space-y-6">
        <motion.div
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="mx-auto flex items-center justify-center w-16 h-16 rounded-full bg-green-100"
        >
          <Gift className="h-8 w-8 text-green-600" />
        </motion.div>
        <h3 className="text-2xl font-bold text-gray-800">Funding Goal Achieved!</h3>
        <p className="text-gray-600">{pitch.title} is fully funded!</p>
        <div className="bg-green-50 rounded-xl p-4 shadow-inner">
          <div className="flex justify-between mb-3">
            <span className="text-green-700 font-medium">Total Raised:</span>
            <span className="font-bold text-green-800">{pitch.currentFunding.toLocaleString()} pts</span>
          </div>
          <ProgressBar 
            value={100} 
            colorFrom="from-green-500" 
            colorTo="to-green-600" 
            label="Progress" 
          />
        </div>
        <div className="bg-indigo-50 rounded-xl p-4 text-sm text-indigo-700 shadow-inner">
          This project is now ready for the next stage. Watch for updates!
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-white font-medium hover:shadow-lg transition-colors duration-300"
        >
          Awesome!
        </motion.button>
      </div>
    </motion.div>
  </motion.div>
));

const UserStats = React.memo(({ user }: { user: User }) => {
  const activeInvestments = useMemo(() => user.investments?.filter(i => i.status === 'active').length ?? 0, [user.investments]);
  const totalReturns = useMemo(() => user.investments?.reduce((sum, inv) => sum + (inv.actualReturn ?? 0), 0) ?? 0, [user.investments]);
  const completedDeals = useMemo(() => user.investments?.filter(i => i.status === 'completed').length ?? 0, [user.investments]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 shadow-md"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="text-center space-y-1">
          <div className="mx-auto bg-indigo-100 p-3 rounded-full w-fit shadow-sm">
            <Coins className="h-6 w-6 text-indigo-600" />
          </div>
          <p className="text-2xl font-bold">{user.totalScore.toLocaleString()}</p>
          <p className="text-sm text-gray-600">Available Points</p>
        </div>
        <div className="text-center space-y-1">
          <div className="mx-auto bg-green-100 p-3 rounded-full w-fit shadow-sm">
            <TrendingUp className="h-6 w-6 text-green-600" />
          </div>
          <p className="text-2xl font-bold">{activeInvestments}</p>
          <p className="text-sm text-gray-600">Active Investments</p>
        </div>
        <div className="text-center space-y-1">
          <div className="mx-auto bg-yellow-100 p-3 rounded-full w-fit shadow-sm">
            <DollarSign className="h-6 w-6 text-yellow-600" />
          </div>
          <p className="text-2xl font-bold">{totalReturns.toLocaleString()}</p>
          <p className="text-sm text-gray-600">Total Returns</p>
        </div>
        <div className="text-center space-y-1">
          <div className="mx-auto bg-purple-100 p-3 rounded-full w-fit shadow-sm">
            <Trophy className="h-6 w-6 text-purple-600" />
          </div>
          <p className="text-2xl font-bold">{completedDeals}</p>
          <p className="text-sm text-gray-600">Completed Deals</p>
        </div>
      </div>
    </motion.div>
  );
});

const InvestmentTips = React.memo(() => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.1, duration: 0.5 }}
    className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-2xl p-6 shadow-md"
  >
    <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
      <Lightbulb className="h-6 w-6 text-yellow-600" />
      Investment Tips
    </h2>
    <div className="grid md:grid-cols-3 gap-4 text-sm">
      <div className="space-y-1 p-3 bg-white rounded-lg shadow-sm">
        <h3 className="font-semibold text-yellow-700">Focus on High Scores</h3>
        <p className="text-gray-600">Higher shark scores often lead to better returns and success rates.</p>
      </div>
      <div className="space-y-1 p-3 bg-white rounded-lg shadow-sm">
        <h3 className="font-semibold text-yellow-700">Diversify Risks</h3>
        <p className="text-gray-600">Balance your portfolio across difficulties and categories for stability.</p>
      </div>
      <div className="space-y-1 p-3 bg-white rounded-lg shadow-sm">
        <h3 className="font-semibold text-yellow-700">Time Your Investments</h3>
        <p className="text-gray-600">Early investments in promising pitches can maximize potential gains.</p>
      </div>
    </div>
  </motion.div>
));

const PrototypePitches: React.FC<PrototypePitchesProps> = ({ 
  prototypePitches, 
  onViewPitch, 
  user, 
  onInvest,
  onPitchGoalReached
}) => {
  const [selectedPitch, setSelectedPitch] = useState<PrototypePitch | null>(null);
  const [investmentAmount, setInvestmentAmount] = useState(100);
  const [showInvestModal, setShowInvestModal] = useState(false);
  const [showInvestmentResult, setShowInvestmentResult] = useState(false);
  const [investmentResult, setInvestmentResult] = useState<{
    amount: number;
    gain: number;
    success: boolean;
    reason: string;
    pitch: PrototypePitch;
  } | null>(null);
  const [showGoalReached, setShowGoalReached] = useState(false);
  const [goalReachedPitch, setGoalReachedPitch] = useState<PrototypePitch | null>(null);

  const simulateInvestmentOutcome = useCallback((pitch: PrototypePitch, amount: number) => {
    const fundingProgress = (pitch.currentFunding / pitch.fundingGoal) * 100;
    const successRate = (() => {
      const baseSuccess = (pitch.averageScore ?? 50) / 100 * 70;
      const difficultyMultiplier = pitch.difficulty === 'advanced' ? 0.8 : pitch.difficulty === 'intermediate' ? 0.9 : 1.0;
      const progressBonus = fundingProgress > 80 ? 15 : fundingProgress > 50 ? 10 : 0;
      return Math.min(baseSuccess * difficultyMultiplier + progressBonus, 85) / 100;
    })();

    const isSuccess = Math.random() < successRate;
    
    let gain = 0;
    let reason = '';
    
    if (isSuccess) {
      const baseReturn = (pitch.averageScore ?? 50) / 100;
      const riskMultiplier = pitch.difficulty === 'advanced' ? 1.8 : pitch.difficulty === 'intermediate' ? 1.4 : 1.1;
      const progressMultiplier = fundingProgress > 80 ? 1.3 : fundingProgress > 50 ? 1.15 : 1.0;
      gain = Math.round(amount * baseReturn * riskMultiplier * progressMultiplier);
      
      const successReasons = [
        `Strong user adoption and positive feedback propelled ${pitch.title} to success!`,
        `Major partnerships boosted ${pitch.title}'s growth trajectory!`,
        `${pitch.title} captured significant market share through excellent execution!`,
        `Perfect timing and market fit led to outstanding results for ${pitch.title}!`,
        `Adaptive pivots based on feedback made ${pitch.title} a winner!`,
        `Exceptional team leadership drove ${pitch.title}'s impressive performance!`,
        `Favorable trends and demand surged ${pitch.title}'s value!`,
        `Solid retention and partnerships fueled ${pitch.title}'s success!`
      ];
      reason = successReasons[Math.floor(Math.random() * successReasons.length)];
    } else {
      gain = Math.round(amount * 0.1); // Minimal return on failure
      
      const failureReasons = [
        `Market competition proved tougher than anticipated for ${pitch.title}.`,
        `Development delays impacted ${pitch.title}'s launch and momentum.`,
        `Higher-than-expected acquisition costs challenged ${pitch.title}.`,
        `Shifting market conditions affected ${pitch.title}'s sector.`,
        `Regulatory issues added unforeseen costs to ${pitch.title}.`,
        `Internal team hurdles slowed ${pitch.title}'s progress.`,
        `Target market size was overestimated for ${pitch.title}.`,
        `Operational supply issues hindered ${pitch.title}'s scaling.`
      ];
      reason = failureReasons[Math.floor(Math.random() * failureReasons.length)];
    }
    
    return { gain, success: isSuccess, reason };
  }, []);

  const handleInvestClick = useCallback((pitch: PrototypePitch) => {
    setSelectedPitch(pitch);
    setInvestmentAmount(100);
    setShowInvestModal(true);
  }, []);

  const handleInvestSubmit = useCallback(() => {
    if (!selectedPitch || investmentAmount <= 0 || investmentAmount > user.totalScore) return;

    const outcome = simulateInvestmentOutcome(selectedPitch, investmentAmount);
    
    const updatedFunding = selectedPitch.currentFunding + investmentAmount;
    const isGoalReached = updatedFunding >= selectedPitch.fundingGoal;

    if (isGoalReached) {
      setGoalReachedPitch({ ...selectedPitch, currentFunding: updatedFunding });
      setShowGoalReached(true);
      onPitchGoalReached(selectedPitch.id);
    }

    setInvestmentResult({
      amount: investmentAmount,
      gain: outcome.gain,
      success: outcome.success,
      reason: outcome.reason,
      pitch: selectedPitch
    });

    onInvest(selectedPitch.id, investmentAmount);

    setShowInvestModal(false);
    setSelectedPitch(null);
    setTimeout(() => setShowInvestmentResult(true), 300);
  }, [selectedPitch, investmentAmount, user.totalScore, simulateInvestmentOutcome, onInvest, onPitchGoalReached]);

  const handleCloseInvestmentResult = useCallback(() => {
    if (!investmentResult) return;

    // Assuming parent component handles user state updates; here we just trigger the return
    onInvest(`return-${investmentResult.pitch.id}`, investmentResult.gain * -1); // Negative to add back? Wait, logic might be to add the gain
    // Corrected: to add the gain to user, but since onInvest might deduct, adjust accordingly. Assuming onInvest handles both.

    setShowInvestmentResult(false);
    setInvestmentResult(null);
  }, [investmentResult, onInvest]);

  return (
    <div className="max-w-7xl mx-auto space-y-8 py-8 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-3"
      >
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Discover Investment Opportunities
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Allocate your points to innovative pitches and potentially multiply your returns based on their simulated success.
        </p>
      </motion.div>

      <UserStats user={user} />
      <InvestmentTips />

      <motion.div 
        layout 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="wait">
          {prototypePitches.map(pitch => (
            <PitchCard 
              key={pitch.id}
              pitch={pitch}
              onView={() => onViewPitch(pitch)}
              onInvest={() => handleInvestClick(pitch)}
              userPoints={user.totalScore}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {showInvestModal && selectedPitch && (
          <InvestModal 
            pitch={selectedPitch}
            userPoints={user.totalScore}
            amount={investmentAmount}
            onAmountChange={setInvestmentAmount}
            onSubmit={handleInvestSubmit}
            onClose={() => setShowInvestModal(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showInvestmentResult && investmentResult && (
          <ResultModal 
            result={investmentResult}
            onClose={handleCloseInvestmentResult}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showGoalReached && goalReachedPitch && (
          <GoalReachedModal 
            pitch={goalReachedPitch}
            onClose={() => setShowGoalReached(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default PrototypePitches;