import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Coins, TrendingUp, Gift, Clock, Star, Zap, Target, 
  Calendar, Award, Trophy, Crown, Sparkles, Plus,
  History, BarChart3, PieChart, Activity
} from 'lucide-react';
import { User, TokenTransaction, Achievement } from '../types';
import { tokenManager, TOKEN_EARNING_SOURCES } from '../utils/tokenSystem';

interface TokenDashboardProps {
  user: User;
  onUserUpdate: (user: User) => void;
}

const TokenDashboard: React.FC<TokenDashboardProps> = ({ user, onUserUpdate }) => {
  const [tokenHistory, setTokenHistory] = useState<TokenTransaction[]>([]);
  const [dailyBonusAvailable, setDailyBonusAvailable] = useState(false);
  const [showClaimAnimation, setShowClaimAnimation] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'overview' | 'history' | 'earn' | 'achievements'>('overview');

  useEffect(() => {
    // Load token history
    const history = tokenManager.getTokenHistory(user.id);
    setTokenHistory(history);

    // Check daily bonus availability
    const canClaim = tokenManager.canClaimDailyBonus(user);
    setDailyBonusAvailable(canClaim);
  }, [user.id]);

  const handleClaimDailyBonus = async () => {
    if (!dailyBonusAvailable) return;

    const bonusAmount = tokenManager.calculateDailyBonus(user);
    const newStreakDays = tokenManager.updateTokenStreak(user);

    const updatedUser = {
      ...user,
      aiTokens: user.aiTokens + bonusAmount,
      tokenStreakDays: newStreakDays,
      lastTokenClaimDate: new Date()
    };

    // Add transaction
    const result = await tokenManager.earnTokens(user, 'daily_login');
    if (result.success) {
      setShowClaimAnimation(true);
      setTimeout(() => setShowClaimAnimation(false), 2000);
      
      onUserUpdate(updatedUser);
      setDailyBonusAvailable(false);
      
      // Refresh history
      const history = tokenManager.getTokenHistory(user.id);
      setTokenHistory(history);
    }
  };

  const getTokenTrendData = () => {
    const last7Days = [];
    const now = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      
      const dayTransactions = tokenHistory.filter(t => 
        t.timestamp.toDateString() === date.toDateString()
      );
      
      const earned = dayTransactions
        .filter(t => t.type === 'earn')
        .reduce((sum, t) => sum + t.amount, 0);
      
      const spent = dayTransactions
        .filter(t => t.type === 'spend')
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);
      
      last7Days.push({
        date: date.toLocaleDateString('en-US', { weekday: 'short' }),
        earned,
        spent,
        net: earned - spent
      });
    }
    
    return last7Days;
  };

  const getTopEarningSources = () => {
    const sourceMap = new Map();
    
    tokenHistory
      .filter(t => t.type === 'earn')
      .forEach(t => {
        const current = sourceMap.get(t.source) || { amount: 0, count: 0 };
        sourceMap.set(t.source, {
          amount: current.amount + t.amount,
          count: current.count + 1
        });
      });
    
    return Array.from(sourceMap.entries())
      .map(([source, data]) => ({
        source,
        ...data,
        name: TOKEN_EARNING_SOURCES.find(s => s.id === source)?.name || source
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);
  };

  const renderOverview = () => {
    const trendData = getTokenTrendData();
    const totalEarned = tokenHistory.filter(t => t.type === 'earn').reduce((sum, t) => sum + t.amount, 0);
    const totalSpent = tokenHistory.filter(t => t.type === 'spend').reduce((sum, t) => sum + Math.abs(t.amount), 0);

    return (
      <div className="space-y-6">
        {/* Token Balance Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-duolingo-green to-duolingo-green-dark rounded-3xl p-8 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 opacity-20">
            <Coins className="h-32 w-32" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-4">
              <Coins className="h-8 w-8" />
              <h2 className="text-2xl font-bold">Token Balance</h2>
            </div>
            <div className="text-5xl font-bold mb-2">{user.aiTokens.toLocaleString()}</div>
            <div className="text-lg opacity-90">
              Max: {user.maxAiTokens.toLocaleString()} • Multiplier: {user.tokenMultiplier || 1.0}x
            </div>
            <div className="mt-4 flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <TrendingUp className="h-5 w-5" />
                <span>Streak: {user.tokenStreakDays || 0} days</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-5 w-5" />
                <span>Reset: {new Date(user.tokenResetDate).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Daily Bonus */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-lg border-2 border-duolingo-yellow/20"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-duolingo-yellow/20 p-3 rounded-xl">
                <Gift className="h-6 w-6 text-duolingo-yellow" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-duolingo-gray-800">Daily Bonus</h3>
                <p className="text-duolingo-gray-600">
                  {dailyBonusAvailable 
                    ? `Claim ${tokenManager.calculateDailyBonus(user)} tokens!`
                    : 'Come back tomorrow for your bonus'
                  }
                </p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: dailyBonusAvailable ? 1.05 : 1 }}
              whileTap={{ scale: dailyBonusAvailable ? 0.95 : 1 }}
              onClick={handleClaimDailyBonus}
              disabled={!dailyBonusAvailable}
              className={`px-6 py-3 rounded-2xl font-bold transition-all ${
                dailyBonusAvailable
                  ? 'bg-gradient-to-r from-duolingo-yellow to-duolingo-orange text-white shadow-duolingo hover:shadow-duolingo-hover'
                  : 'bg-duolingo-gray-200 text-duolingo-gray-500 cursor-not-allowed'
              }`}
            >
              {dailyBonusAvailable ? 'Claim Now' : 'Claimed'}
            </motion.button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-lg text-center"
          >
            <div className="bg-duolingo-green/20 p-3 rounded-full w-fit mx-auto mb-3">
              <TrendingUp className="h-6 w-6 text-duolingo-green" />
            </div>
            <div className="text-2xl font-bold text-duolingo-gray-800">{totalEarned.toLocaleString()}</div>
            <div className="text-sm text-duolingo-gray-600">Total Earned</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-6 shadow-lg text-center"
          >
            <div className="bg-duolingo-red/20 p-3 rounded-full w-fit mx-auto mb-3">
              <Target className="h-6 w-6 text-duolingo-red" />
            </div>
            <div className="text-2xl font-bold text-duolingo-gray-800">{totalSpent.toLocaleString()}</div>
            <div className="text-sm text-duolingo-gray-600">Total Spent</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl p-6 shadow-lg text-center"
          >
            <div className="bg-duolingo-blue/20 p-3 rounded-full w-fit mx-auto mb-3">
              <Activity className="h-6 w-6 text-duolingo-blue" />
            </div>
            <div className="text-2xl font-bold text-duolingo-gray-800">{tokenHistory.length}</div>
            <div className="text-sm text-duolingo-gray-600">Transactions</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl p-6 shadow-lg text-center"
          >
            <div className="bg-duolingo-purple/20 p-3 rounded-full w-fit mx-auto mb-3">
              <Crown className="h-6 w-6 text-duolingo-purple" />
            </div>
            <div className="text-2xl font-bold text-duolingo-gray-800">{totalEarned - totalSpent}</div>
            <div className="text-sm text-duolingo-gray-600">Net Tokens</div>
          </motion.div>
        </div>

        {/* 7-Day Trend Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl p-6 shadow-lg"
        >
          <h3 className="text-xl font-bold text-duolingo-gray-800 mb-4 flex items-center space-x-2">
            <BarChart3 className="h-6 w-6 text-duolingo-blue" />
            <span>7-Day Token Activity</span>
          </h3>
          <div className="space-y-3">
            {trendData.map((day, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-12 text-sm font-medium text-duolingo-gray-600">{day.date}</div>
                <div className="flex-1 flex items-center space-x-2">
                  <div className="flex-1 bg-duolingo-gray-100 rounded-full h-6 relative overflow-hidden">
                    <div 
                      className="bg-duolingo-green h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(5, (day.earned / Math.max(...trendData.map(d => d.earned))) * 100)}%` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-duolingo-gray-700">
                      +{day.earned}
                    </div>
                  </div>
                  <div className="w-16 text-right text-sm font-medium text-duolingo-red">
                    -{day.spent}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  };

  const renderHistory = () => (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-duolingo-gray-800 flex items-center space-x-2">
        <History className="h-6 w-6" />
        <span>Transaction History</span>
      </h3>
      
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="max-h-96 overflow-y-auto">
          {tokenHistory.length === 0 ? (
            <div className="p-8 text-center text-duolingo-gray-500">
              <Coins className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No transactions yet. Start earning tokens!</p>
            </div>
          ) : (
            tokenHistory.map((transaction, index) => (
              <motion.div
                key={transaction.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center justify-between p-4 border-b border-duolingo-gray-100 last:border-b-0"
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${
                    transaction.type === 'earn' ? 'bg-duolingo-green/20' : 'bg-duolingo-red/20'
                  }`}>
                    {transaction.type === 'earn' ? (
                      <Plus className={`h-4 w-4 text-duolingo-green`} />
                    ) : (
                      <Target className={`h-4 w-4 text-duolingo-red`} />
                    )}
                  </div>
                  <div>
                    <div className="font-medium text-duolingo-gray-800">{transaction.description}</div>
                    <div className="text-sm text-duolingo-gray-500">
                      {transaction.timestamp.toLocaleDateString()} {transaction.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
                <div className={`font-bold ${
                  transaction.type === 'earn' ? 'text-duolingo-green' : 'text-duolingo-red'
                }`}>
                  {transaction.type === 'earn' ? '+' : ''}{transaction.amount}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  const renderEarningSources = () => {
    const topSources = getTopEarningSources();
    
    return (
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-duolingo-gray-800 flex items-center space-x-2">
          <Sparkles className="h-6 w-6" />
          <span>Ways to Earn Tokens</span>
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          {TOKEN_EARNING_SOURCES.map((source, index) => {
            const userStats = topSources.find(s => s.source === source.id);
            const canEarn = !source.requirements || 
              ((!source.requirements.level || user.level >= source.requirements.level) &&
               (!source.requirements.streak || (user.tokenStreakDays || 0) >= source.requirements.streak));

            return (
              <motion.div
                key={source.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-white rounded-2xl p-6 shadow-lg border-2 ${
                  canEarn ? 'border-duolingo-green/20' : 'border-duolingo-gray-200'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-duolingo-gray-800">{source.name}</h4>
                  <div className="flex items-center space-x-1">
                    <Coins className="h-4 w-4 text-duolingo-green" />
                    <span className="font-bold text-duolingo-green">{source.baseAmount}</span>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-duolingo-gray-600">Base Amount:</span>
                    <span className="font-medium">{source.baseAmount} tokens</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-duolingo-gray-600">Multiplier:</span>
                    <span className="font-medium">{source.multiplier}x</span>
                  </div>
                  {source.maxDaily && (
                    <div className="flex justify-between">
                      <span className="text-duolingo-gray-600">Daily Limit:</span>
                      <span className="font-medium">{source.maxDaily}</span>
                    </div>
                  )}
                  {source.requirements && (
                    <div className="text-duolingo-orange text-xs">
                      {source.requirements.level && `Requires Level ${source.requirements.level}`}
                      {source.requirements.streak && `Requires ${source.requirements.streak} day streak`}
                    </div>
                  )}
                </div>

                {userStats && (
                  <div className="mt-4 pt-4 border-t border-duolingo-gray-100">
                    <div className="flex justify-between text-sm">
                      <span className="text-duolingo-gray-600">Your Stats:</span>
                      <span className="font-bold text-duolingo-blue">
                        {userStats.amount} tokens ({userStats.count} times)
                      </span>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <div className="text-6xl mb-4">💰</div>
        <h1 className="text-4xl font-bold text-duolingo-gray-800 font-display">Token Dashboard</h1>
        <p className="text-duolingo-gray-600 text-lg">
          Manage your AI tokens and track your earning progress
        </p>
      </motion.div>

      {/* Tab Navigation */}
      <div className="flex justify-center">
        <div className="bg-duolingo-gray-100 rounded-2xl p-1 flex">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'history', label: 'History', icon: History },
            { id: 'earn', label: 'Earn More', icon: Plus },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id as any)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all ${
                selectedTab === tab.id
                  ? 'bg-white text-duolingo-gray-800 shadow-sm'
                  : 'text-duolingo-gray-600 hover:text-duolingo-gray-800'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {selectedTab === 'overview' && renderOverview()}
          {selectedTab === 'history' && renderHistory()}
          {selectedTab === 'earn' && renderEarningSources()}
        </motion.div>
      </AnimatePresence>

      {/* Claim Animation */}
      <AnimatePresence>
        {showClaimAnimation && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
          >
            <div className="bg-duolingo-yellow text-white px-8 py-4 rounded-3xl font-bold text-xl shadow-2xl">
              <div className="flex items-center space-x-3">
                <Sparkles className="h-8 w-8" />
                <span>+{tokenManager.calculateDailyBonus(user)} Tokens!</span>
                <Sparkles className="h-8 w-8" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TokenDashboard;