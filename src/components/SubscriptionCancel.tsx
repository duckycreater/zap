import React from 'react';
import { motion } from 'framer-motion';
import { XCircle, ArrowLeft, RefreshCw, Home } from 'lucide-react';

const SubscriptionCancel: React.FC = () => {
  const handleRetry = () => {
    window.history.back();
  };

  const handleGoHome = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-duolingo-red/10 via-white to-duolingo-gray/10 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl p-8 max-w-md w-full shadow-card-hover border-4 border-duolingo-red/20 text-center"
      >
        {/* Cancel Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring' }}
          className="bg-duolingo-red/20 p-6 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center"
        >
          <XCircle className="h-12 w-12 text-duolingo-red" />
        </motion.div>

        {/* Cancel Message */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-4 mb-8"
        >
          <h1 className="text-3xl font-bold text-duolingo-gray-800 font-display">
            Subscription Cancelled
          </h1>
          
          <p className="text-duolingo-gray-600">
            No worries! Your subscription upgrade was cancelled and no payment was processed.
          </p>

          <div className="bg-duolingo-blue/10 rounded-2xl p-4">
            <h3 className="font-bold text-duolingo-blue mb-2">You can still:</h3>
            <ul className="text-sm text-duolingo-gray-700 space-y-1 text-left">
              <li>• Continue using free features</li>
              <li>• Submit up to 3 pitches per month</li>
              <li>• Access basic learning content</li>
              <li>• Upgrade anytime from your profile</li>
            </ul>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRetry}
            className="w-full bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white py-4 rounded-2xl font-bold shadow-duolingo hover:shadow-duolingo-hover transition-all flex items-center justify-center space-x-2"
          >
            <RefreshCw className="h-5 w-5" />
            <span>Try Again</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleGoHome}
            className="w-full bg-duolingo-gray-200 text-duolingo-gray-700 py-4 rounded-2xl font-bold hover:bg-duolingo-gray-300 transition-all flex items-center justify-center space-x-2"
          >
            <Home className="h-5 w-5" />
            <span>Continue with Free Plan</span>
          </motion.button>
        </div>

        <p className="text-xs text-duolingo-gray-500 mt-4">
          Questions? Contact our support team anytime.
        </p>
      </motion.div>
    </div>
  );
};

export default SubscriptionCancel;