import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award, Eye, TrendingUp, Filter, Star, User, Lightbulb } from 'lucide-react';
import { Pitch } from '../types';

interface LeaderboardProps {
  pitches: Pitch[];
  onViewPitch: (pitch: Pitch) => void;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ pitches, onViewPitch }) => {
  const [filter, setFilter] = useState<'all' | 'category' | 'user' | 'prototype'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  // Filter pitches to only include those with scores and not rejected
  const scoredPitches = pitches.filter(p => 
    p.averageScore !== undefined && 
    !p.rejected && 
    p.scores && 
    p.scores.length > 0
  );
  
  const sortedPitches = [...scoredPitches].sort((a, b) => (b.averageScore || 0) - (a.averageScore || 0));

  const categories = Array.from(new Set(scoredPitches.map(p => p.category)));
  
  const filteredPitches = (() => {
    let filtered = sortedPitches;
    
    if (filter === 'category' && selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory);
    } else if (filter === 'user') {
      filtered = filtered.filter(p => !p.isPrototype);
    } else if (filter === 'prototype') {
      filtered = filtered.filter(p => p.isPrototype);
    }
    
    return filtered;
  })();

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Trophy className="h-6 w-6 text-duolingo-yellow" />;
      case 1:
        return <Medal className="h-6 w-6 text-duolingo-gray-400" />;
      case 2:
        return <Award className="h-6 w-6 text-duolingo-orange" />;
      default:
        return <div className="w-6 h-6 bg-duolingo-gray-300 rounded-full flex items-center justify-center text-xs font-bold text-duolingo-gray-600">{index + 1}</div>;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-duolingo-green bg-duolingo-green/10 border-duolingo-green/20';
    if (score >= 80) return 'text-duolingo-blue bg-duolingo-blue/10 border-duolingo-blue/20';
    if (score >= 70) return 'text-duolingo-yellow bg-duolingo-yellow/10 border-duolingo-yellow/20';
    if (score >= 60) return 'text-duolingo-orange bg-duolingo-orange/10 border-duolingo-orange/20';
    return 'text-duolingo-red bg-duolingo-red/10 border-duolingo-red/20';
  };

  if (scoredPitches.length === 0) {
    return (
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-12 shadow-card-hover border-4 border-duolingo-gray-100"
        >
          <div className="text-6xl mb-6">🏆</div>
          <h2 className="text-3xl font-bold text-duolingo-gray-800 mb-4 font-display">No Scored Pitches Yet</h2>
          <p className="text-duolingo-gray-600 text-lg">
            Submit your first pitch and get it scored by the sharks to appear on the leaderboard!
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <div className="text-6xl mb-4">🏆</div>
        <h1 className="text-4xl font-bold text-duolingo-gray-800 font-display">
          Pitch Leaderboard
        </h1>
        <p className="text-duolingo-gray-600 text-lg">
          See how all pitches rank based on shark scores
        </p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-6 shadow-card border-2 border-duolingo-gray-100"
      >
        <div className="flex items-center space-x-4 mb-4">
          <Filter className="h-5 w-5 text-duolingo-gray-600" />
          <span className="font-bold text-duolingo-gray-800">Filter by:</span>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-2xl font-bold transition-all ${
              filter === 'all'
                ? 'bg-duolingo-green text-white shadow-duolingo'
                : 'bg-duolingo-gray-100 text-duolingo-gray-600 hover:bg-duolingo-gray-200'
            }`}
          >
            All Pitches
          </button>
          <button
            onClick={() => setFilter('user')}
            className={`px-4 py-2 rounded-2xl font-bold transition-all flex items-center space-x-2 ${
              filter === 'user'
                ? 'bg-duolingo-blue text-white shadow-duolingo'
                : 'bg-duolingo-gray-100 text-duolingo-gray-600 hover:bg-duolingo-gray-200'
            }`}
          >
            <User className="h-4 w-4" />
            <span>User Pitches</span>
          </button>
          <button
            onClick={() => setFilter('prototype')}
            className={`px-4 py-2 rounded-2xl font-bold transition-all flex items-center space-x-2 ${
              filter === 'prototype'
                ? 'bg-duolingo-purple text-white shadow-duolingo'
                : 'bg-duolingo-gray-100 text-duolingo-gray-600 hover:bg-duolingo-gray-200'
            }`}
          >
            <Lightbulb className="h-4 w-4" />
            <span>Examples</span>
          </button>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => {
                setFilter('category');
                setSelectedCategory(category);
              }}
              className={`px-4 py-2 rounded-2xl font-bold transition-all ${
                filter === 'category' && selectedCategory === category
                  ? 'bg-duolingo-orange text-white shadow-duolingo'
                  : 'bg-duolingo-gray-100 text-duolingo-gray-600 hover:bg-duolingo-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Top 3 Podium */}
      {filteredPitches.length >= 3 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6 mb-8"
        >
          {/* 2nd Place */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-duolingo-gray-50 to-duolingo-gray-100 rounded-3xl p-6 text-center order-2 md:order-1 border-4 border-duolingo-gray-200"
          >
            <div className="bg-duolingo-gray-400 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center shadow-lg">
              <Medal className="h-8 w-8 text-white" />
            </div>
            <h3 className="font-bold text-duolingo-gray-800 mb-2 font-display">{filteredPitches[1].title}</h3>
            <div className="flex items-center justify-center space-x-1 mb-2">
              {!filteredPitches[1].isPrototype && <User className="h-4 w-4 text-duolingo-blue" />}
              {filteredPitches[1].isPrototype && <Lightbulb className="h-4 w-4 text-duolingo-purple" />}
            </div>
            <div className={`text-2xl font-bold px-4 py-2 rounded-2xl inline-block border-2 ${getScoreColor(filteredPitches[1].averageScore!)}`}>
              {filteredPitches[1].averageScore!.toFixed(1)}
            </div>
            <p className="text-sm text-duolingo-gray-600 mt-2 font-medium">🥈 2nd Place</p>
          </motion.div>

          {/* 1st Place */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-duolingo-yellow/20 to-duolingo-yellow/30 rounded-3xl p-6 text-center order-1 md:order-2 transform md:scale-110 border-4 border-duolingo-yellow"
          >
            <div className="bg-duolingo-yellow p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center shadow-lg">
              <Trophy className="h-10 w-10 text-white" />
            </div>
            <h3 className="font-bold text-duolingo-gray-800 mb-2 font-display">{filteredPitches[0].title}</h3>
            <div className="flex items-center justify-center space-x-1 mb-2">
              {!filteredPitches[0].isPrototype && <User className="h-4 w-4 text-duolingo-blue" />}
              {filteredPitches[0].isPrototype && <Lightbulb className="h-4 w-4 text-duolingo-purple" />}
            </div>
            <div className={`text-3xl font-bold px-4 py-2 rounded-2xl inline-block border-2 ${getScoreColor(filteredPitches[0].averageScore!)}`}>
              {filteredPitches[0].averageScore!.toFixed(1)}
            </div>
            <p className="text-sm text-duolingo-gray-600 mt-2 font-medium">🏆 Champion</p>
          </motion.div>

          {/* 3rd Place */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-duolingo-orange/20 to-duolingo-orange/30 rounded-3xl p-6 text-center order-3 border-4 border-duolingo-orange"
          >
            <div className="bg-duolingo-orange p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center shadow-lg">
              <Award className="h-8 w-8 text-white" />
            </div>
            <h3 className="font-bold text-duolingo-gray-800 mb-2 font-display">{filteredPitches[2].title}</h3>
            <div className="flex items-center justify-center space-x-1 mb-2">
              {!filteredPitches[2].isPrototype && <User className="h-4 w-4 text-duolingo-blue" />}
              {filteredPitches[2].isPrototype && <Lightbulb className="h-4 w-4 text-duolingo-purple" />}
            </div>
            <div className={`text-2xl font-bold px-4 py-2 rounded-2xl inline-block border-2 ${getScoreColor(filteredPitches[2].averageScore!)}`}>
              {filteredPitches[2].averageScore!.toFixed(1)}
            </div>
            <p className="text-sm text-duolingo-gray-600 mt-2 font-medium">🥉 3rd Place</p>
          </motion.div>
        </motion.div>
      )}

      {/* Full Rankings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-3xl shadow-card-hover overflow-hidden border-4 border-duolingo-gray-100"
      >
        <div className="bg-gradient-to-r from-duolingo-green to-duolingo-green-dark p-6 text-white">
          <h2 className="text-2xl font-bold font-display">Complete Rankings</h2>
          <p className="opacity-90">
            {filteredPitches.length} pitches {filter === 'category' ? `in ${selectedCategory}` : filter === 'user' ? 'from users' : filter === 'prototype' ? 'examples' : 'total'}
          </p>
        </div>

        <div className="divide-y-2 divide-duolingo-gray-100">
          {filteredPitches.map((pitch, index) => (
            <motion.div
              key={pitch.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className="p-6 hover:bg-duolingo-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-12 h-12">
                    {getRankIcon(index)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-bold text-duolingo-gray-800 font-display">{pitch.title}</h3>
                      {!pitch.isPrototype && (
                        <div className="bg-duolingo-blue/10 text-duolingo-blue px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                          <User className="h-3 w-3" />
                          <span>User</span>
                        </div>
                      )}
                      {pitch.isPrototype && (
                        <div className="bg-duolingo-purple/10 text-duolingo-purple px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                          <Lightbulb className="h-3 w-3" />
                          <span>Example</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center space-x-3 text-sm text-duolingo-gray-600">
                      <span className="bg-duolingo-green/10 text-duolingo-green px-2 py-1 rounded-full text-xs font-medium">
                        {pitch.category}
                      </span>
                      <span>Target: {pitch.targetAudience}</span>
                      {pitch.authorName && (
                        <span>by {pitch.authorName}</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-duolingo-yellow fill-current" />
                    <div className={`text-2xl font-bold px-4 py-2 rounded-2xl border-2 ${getScoreColor(pitch.averageScore!)}`}>
                      {pitch.averageScore!.toFixed(1)}
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onViewPitch(pitch)}
                    className="bg-duolingo-blue text-white px-4 py-2 rounded-2xl hover:bg-duolingo-blue-dark transition-colors flex items-center space-x-2 font-bold shadow-duolingo"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Leaderboard;