import React from 'react';
import { motion } from 'framer-motion';
import { Home, PlusCircle, Trophy, User as UserIcon, Zap, BookOpen, Lightbulb, LogOut, Crown, Menu, Building2 } from 'lucide-react';
import { User as UserType } from '../types';

interface HeaderProps {
  currentView: 'home' | 'pitch' | 'tank' | 'leaderboard' | 'profile' | 'learning' | 'prototypes' | 'simulation';
  onViewChange: (view: 'home' | 'pitch' | 'tank' | 'leaderboard' | 'profile' | 'learning' | 'prototypes' | 'simulation') => void;
  user: UserType;
  onLogout: () => void;
  onShowSubscription?: () => void;
  onShowAICoaching?: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onViewChange, user, onLogout, onShowSubscription, onShowAICoaching }) => {
  const getLanguageText = (key: string, lang: 'en' | 'zh' | 'vi') => {
    const texts = {
      en: {
        home: 'Home',
        pitch: 'Pitch',
        examples: 'Examples',
        learn: 'Learn',
        ranks: 'Ranks',
        profile: 'Profile',
        logout: 'Logout'
      },
      zh: {
        home: '首页',
        pitch: '推介',
        examples: '示例',
        learn: '学习',
        ranks: '排名',
        profile: '个人',
        logout: '登出'
      },
      vi: {
        home: 'Trang chủ',
        pitch: 'Thuyết trình',
        examples: 'Ví dụ',
        learn: 'Học tập',
        ranks: 'Xếp hạng',
        profile: 'Hồ sơ',
        logout: 'Đăng xuất'
      }
    };
    return texts[lang][key] || texts.en[key];
  };

  const navItems = [
    { key: 'home', icon: Home, label: getLanguageText('home', user.language), color: 'text-duolingo-green' },
    { key: 'pitch', icon: PlusCircle, label: getLanguageText('pitch', user.language), color: 'text-duolingo-blue' },
    { key: 'prototypes', icon: Lightbulb, label: getLanguageText('examples', user.language), color: 'text-duolingo-purple' },
    { key: 'simulation', icon: Building2, label: 'Business', color: 'text-duolingo-orange' },
    { key: 'learning', icon: BookOpen, label: getLanguageText('learn', user.language), color: 'text-duolingo-orange' },
    { key: 'leaderboard', icon: Trophy, label: getLanguageText('ranks', user.language), color: 'text-duolingo-yellow' },
    { key: 'profile', icon: UserIcon, label: getLanguageText('profile', user.language), color: 'text-duolingo-red' },
  ] as const;

  return (
    <>
      {/* Mobile Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-white shadow-lg border-b-4 border-duolingo-green sticky top-0 z-40"
      >
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo - Compact for mobile */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => onViewChange('home')}
            >
              <div className="bg-gradient-to-br from-duolingo-green to-duolingo-green-dark p-2 rounded-xl shadow-duolingo">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold text-duolingo-gray-800 font-display">
                  Shark Tank
                </h1>
                <p className="text-xs text-duolingo-gray-600 font-medium">Teen Edition</p>
              </div>
            </motion.div>

            {/* User Info - Mobile optimized */}
            <div className="flex items-center space-x-3">
              {/* Points Display */}
              <div className="flex items-center space-x-1 bg-duolingo-yellow/10 px-3 py-1 rounded-xl">
                <Crown className="h-4 w-4 text-duolingo-yellow" />
                <span className="font-bold text-duolingo-gray-800 text-sm">{user.totalScore}</span>
              </div>

              {/* User Avatar */}
              <div className="flex items-center space-x-2">
                <div className="text-right hidden sm:block">
                  <p className="font-bold text-duolingo-gray-800 text-sm">{user.name}</p>
                  <p className="text-xs text-duolingo-gray-600">
                    Level {user.level} • {user.subscriptionStatus === 'free' ? 'Free' : user.subscriptionStatus?.charAt(0).toUpperCase() + user.subscriptionStatus?.slice(1) || 'Free'}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-duolingo-blue to-duolingo-blue-dark p-2 rounded-xl text-lg shadow-card">
                  {user.avatar}
                </div>
              </div>

              {/* Logout Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onLogout}
                className="p-2 text-duolingo-gray-600 hover:text-duolingo-red hover:bg-duolingo-red/10 rounded-xl transition-all"
                title={getLanguageText('logout', user.language)}
              >
                <LogOut className="h-5 w-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t-4 border-duolingo-green shadow-lg z-40">
        <div className="flex justify-around items-center py-2 px-2">
          {navItems.map(({ key, icon: Icon, label, color }) => (
            <motion.button
              key={key}
              whileTap={{ scale: 0.9 }}
              onClick={() => onViewChange(key)}
              className={`flex flex-col items-center space-y-1 px-2 py-2 rounded-xl transition-all min-w-0 flex-1 ${
                currentView === key
                  ? 'bg-duolingo-green text-white shadow-duolingo transform -translate-y-1'
                  : 'text-duolingo-gray-600 hover:text-duolingo-green'
              }`}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              <span className="text-xs font-medium truncate w-full text-center">{label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </>
  );
};

export default Header;