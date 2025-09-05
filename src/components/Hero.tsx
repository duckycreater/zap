import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, TrendingUp, Users, Award, Zap, Star, Target, Plus } from 'lucide-react';
import { User, Pitch } from '../types';

interface HeroProps {
  onStartPitch: () => void;
  user: User;
  recentPitches: Pitch[];
}

const Hero: React.FC<HeroProps> = ({ onStartPitch, user, recentPitches }) => {
  const getLanguageText = (key: string, lang: 'en' | 'zh' | 'vi') => {
    const texts = {
      en: {
        welcomeBack: 'Welcome back',
        readyToPitch: 'Ready to pitch your next amazing idea? Get scored by our virtual sharks!',
        startNewPitch: 'Start New Pitch',
        pitches: 'Pitches',
        score: 'Score',
        level: 'Level',
        badges: 'Badges',
        recentPitches: 'Your Recent Pitches',
        dailyChallenge: 'Daily Challenge',
        challengeDescription: 'Create a pitch about solving an environmental problem and earn bonus points!',
        acceptChallenge: 'Accept Challenge'
      },
      zh: {
        welcomeBack: '欢迎回来',
        readyToPitch: '准备好展示您的下一个惊人想法了吗？让我们的虚拟鲨鱼为您评分！',
        startNewPitch: '开始新推介',
        pitches: '推介',
        score: '分数',
        level: '等级',
        badges: '徽章',
        recentPitches: '您最近的推介',
        dailyChallenge: '每日挑战',
        challengeDescription: '创建一个关于解决环境问题的推介并获得奖励积分！',
        acceptChallenge: '接受挑战'
      },
      vi: {
        welcomeBack: 'Chào mừng trở lại',
        readyToPitch: 'Sẵn sàng thuyết trình ý tưởng tuyệt vời tiếp theo? Hãy để các cá mập ảo chấm điểm!',
        startNewPitch: 'Bắt Đầu Thuyết Trình Mới',
        pitches: 'Thuyết trình',
        score: 'Điểm',
        level: 'Cấp độ',
        badges: 'Huy hiệu',
        recentPitches: 'Thuyết Trình Gần Đây',
        dailyChallenge: 'Thử Thách Hàng Ngày',
        challengeDescription: 'Tạo một bài thuyết trình về giải quyết vấn đề môi trường và kiếm điểm thưởng!',
        acceptChallenge: 'Chấp Nhận Thử Thách'
      }
    };
    return texts[lang][key] || texts.en[key];
  };

  const stats = [
    { icon: Rocket, label: getLanguageText('pitches', user.language), value: recentPitches.length, color: 'from-duolingo-blue to-duolingo-blue-dark' },
    { icon: TrendingUp, label: getLanguageText('score', user.language), value: user.totalScore || 0, color: 'from-duolingo-green to-duolingo-green-dark' },
    { icon: Users, label: getLanguageText('level', user.language), value: user.level || 1, color: 'from-duolingo-purple to-duolingo-purple-dark' },
    { icon: Award, label: getLanguageText('badges', user.language), value: (user.badges?.filter(b => b.earned)?.length || 0), color: 'from-duolingo-orange to-duolingo-orange-dark' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section - Mobile optimized */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-6"
      >
        {/* Main Hero Card */}
        <div className="bg-white rounded-3xl p-6 shadow-card-hover border-4 border-duolingo-green/20">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="text-5xl mb-4"
          >
            🦈
          </motion.div>
          
          <motion.h1
            className="text-2xl md:text-3xl font-bold text-duolingo-gray-800 mb-3 font-display"
            animate={{ 
              backgroundPosition: ['0%', '100%', '0%'],
            }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            {getLanguageText('welcomeBack', user.language)}, <span className="text-duolingo-green">{user.name}</span>! 🚀
          </motion.h1>
          
          <p className="text-lg text-duolingo-gray-600 mb-6 font-medium">
            {getLanguageText('readyToPitch', user.language)}
          </p>

          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStartPitch}
            className="bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white px-6 py-4 rounded-2xl text-lg font-bold shadow-duolingo hover:shadow-duolingo-hover transition-all duration-200 transform hover:-translate-y-1 w-full sm:w-auto"
          >
            <div className="flex items-center justify-center space-x-3">
              <Plus className="h-6 w-6" />
              <span>{getLanguageText('startNewPitch', user.language)}</span>
              <Zap className="h-6 w-6" />
            </div>
          </motion.button>
        </div>
      </motion.div>

      {/* Stats Grid - Mobile optimized */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-white rounded-2xl p-4 shadow-card hover:shadow-card-hover transition-all duration-300 border-2 border-duolingo-gray-100"
          >
            <div className="flex flex-col items-center space-y-2">
              <div className={`bg-gradient-to-br ${stat.color} p-3 rounded-2xl shadow-lg`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-duolingo-gray-800 font-display">{stat.value}</p>
                <p className="text-xs text-duolingo-gray-600 font-medium">{stat.label}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Pitches - Mobile optimized */}
      {recentPitches.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-bold text-duolingo-gray-800 text-center font-display">
            {getLanguageText('recentPitches', user.language)}
          </h2>
          <div className="space-y-3">
            {recentPitches.map((pitch, index) => (
              <motion.div
                key={pitch.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.02, y: -2 }}
                className="bg-white rounded-2xl p-4 shadow-card hover:shadow-card-hover transition-all duration-300 border-2 border-duolingo-gray-100"
              >
                <div className="space-y-3">
                  <h3 className="font-bold text-duolingo-gray-800 text-lg font-display">{pitch.title}</h3>
                  <p className="text-duolingo-gray-600 line-clamp-2 text-sm">{pitch.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="bg-duolingo-blue/10 text-duolingo-blue px-3 py-1 rounded-full text-xs font-medium">
                      {pitch.category}
                    </span>
                    {pitch.averageScore && (
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-duolingo-yellow fill-current" />
                        <span className="font-bold text-lg text-duolingo-green">
                          {pitch.averageScore.toFixed(1)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Daily Challenge - Mobile optimized */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="bg-gradient-to-r from-duolingo-purple to-duolingo-purple-dark rounded-3xl p-6 text-center text-white shadow-card-hover"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-4xl mb-4"
        >
          🌟
        </motion.div>
        <h2 className="text-2xl font-bold mb-3 font-display">
          {getLanguageText('dailyChallenge', user.language)}
        </h2>
        <p className="text-lg mb-6 opacity-90">
          {getLanguageText('challengeDescription', user.language)}
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStartPitch}
          className="bg-white text-duolingo-purple px-6 py-3 rounded-2xl font-bold text-lg hover:bg-duolingo-gray-50 transition-colors shadow-lg w-full sm:w-auto"
        >
          <div className="flex items-center justify-center space-x-2">
            <Target className="h-5 w-5" />
            <span>{getLanguageText('acceptChallenge', user.language)}</span>
          </div>
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Hero;