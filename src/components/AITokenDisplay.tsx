import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Info, Plus } from 'lucide-react';
import { User } from '../types';
import { getSubscriptionPlan } from '../utils/subscription';

interface AITokenDisplayProps {
  user: User;
  onUpgrade?: () => void;
  showDetails?: boolean;
}

const AITokenDisplay: React.FC<AITokenDisplayProps> = ({ user, onUpgrade, showDetails = false }) => {
  const plan = getSubscriptionPlan(user.subscriptionStatus);
  const tokenPercentage = plan ? (user.aiTokens / plan.features.aiTokensPerMonth) * 100 : 0;
  
  const getTokenColor = (percentage: number) => {
    if (percentage > 50) return 'from-duolingo-green to-duolingo-green-dark';
    if (percentage > 25) return 'from-duolingo-yellow to-duolingo-orange';
    return 'from-duolingo-red to-duolingo-red-dark';
  };

  const getNextResetDate = () => {
    const resetDate = new Date(user.tokenResetDate);
    const nextMonth = new Date(resetDate);
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    return nextMonth.toLocaleDateString();
  };

  return (
    <div className="bg-white rounded-2xl p-4 shadow-card border-2 border-duolingo-gray-100">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <div className="bg-gradient-to-r from-duolingo-blue to-duolingo-blue-dark p-2 rounded-xl">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-duolingo-gray-800">AI Tokens</h3>
            <p className="text-xs text-duolingo-gray-600">
              {user.aiTokens} / {plan?.features.aiTokensPerMonth || 0}
            </p>
          </div>
        </div>
        
        {onUpgrade && user.subscriptionStatus === 'free' && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onUpgrade}
            className="bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white px-3 py-1 rounded-xl text-xs font-bold flex items-center space-x-1"
          >
            <Plus className="h-3 w-3" />
            <span>Upgrade</span>
          </motion.button>
        )}
      </div>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="w-full bg-duolingo-gray-200 rounded-full h-2">
          <motion.div
            className={`bg-gradient-to-r ${getTokenColor(tokenPercentage)} h-2 rounded-full transition-all duration-500`}
            style={{ width: `${Math.min(tokenPercentage, 100)}%` }}
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(tokenPercentage, 100)}%` }}
          />
        </div>
      </div>

      {showDetails && (
        <div className="space-y-2 text-xs text-duolingo-gray-600">
          <div className="flex items-center space-x-1">
            <Info className="h-3 w-3" />
            <span>Resets on {getNextResetDate()}</span>
          </div>
          
          {user.aiTokens < 20 && (
            <div className="bg-duolingo-red/10 text-duolingo-red p-2 rounded-lg">
              <p className="font-medium">Low tokens!</p>
              <p>Consider upgrading for more AI features.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AITokenDisplay;