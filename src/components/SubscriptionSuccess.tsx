import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Crown, ArrowRight, Home } from 'lucide-react';
import { getUserSubscription } from '../utils/stripe';
import { getProductByPriceId } from '../stripe-config';

const SubscriptionSuccess: React.FC = () => {
  const [subscription, setSubscription] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const subData = await getUserSubscription();
        setSubscription(subData);
      } catch (error) {
        console.error('Error fetching subscription:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSubscription();
  }, []);

  const getSubscriptionDetails = () => {
    if (!subscription?.price_id) return null;
    return getProductByPriceId(subscription.price_id);
  };

  const subscriptionDetails = getSubscriptionDetails();

  const getDisplayName = (product: any) => {
    if (!product) return '';
    return `${product.name} ${product.interval === 'year' ? 'Annual' : 'Monthly'}`;
  };
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-duolingo-green/10 via-white to-duolingo-blue/10 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-duolingo-green border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-duolingo-gray-600 font-medium">Loading subscription details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-duolingo-green/10 via-white to-duolingo-blue/10 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl p-8 max-w-md w-full shadow-card-hover border-4 border-duolingo-green/20 text-center"
      >
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring' }}
          className="bg-duolingo-green/20 p-6 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center"
        >
          <CheckCircle className="h-12 w-12 text-duolingo-green" />
        </motion.div>

        {/* Success Message */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-4 mb-8"
        >
          <h1 className="text-3xl font-bold text-duolingo-gray-800 font-display">
            🎉 Welcome to Premium!
          </h1>
          
          {subscriptionDetails ? (
            <div className="bg-duolingo-gray-50 rounded-2xl p-6 space-y-3">
              <div className="flex items-center justify-center space-x-2 mb-3">
                <Crown className="h-6 w-6 text-duolingo-yellow" />
                <h2 className="text-xl font-bold text-duolingo-gray-800">
                  {getDisplayName(subscriptionDetails)} Plan
                </h2>
              </div>
              <p className="text-duolingo-gray-600">{subscriptionDetails.description}</p>
              <div className="text-2xl font-bold text-duolingo-green">
                {subscriptionDetails.price === 0 ? 'Free' : `${formatPrice(subscriptionDetails.price, subscriptionDetails.currency)}/${subscriptionDetails.interval}`}
              </div>
              {subscriptionDetails.interval === 'year' && (
                <div className="bg-duolingo-green/10 rounded-xl p-3">
                  <p className="text-sm text-duolingo-green font-medium">
                    🎉 You're saving with the annual plan!
                  </p>
                </div>
              )}
            </div>
          ) : (
            <p className="text-duolingo-gray-600">
              Your subscription has been activated successfully!
            </p>
          )}

          <div className="bg-duolingo-blue/10 rounded-2xl p-4">
            <h3 className="font-bold text-duolingo-blue mb-2">What's Next?</h3>
            <ul className="text-sm text-duolingo-gray-700 space-y-1 text-left">
              <li>• Access to premium AI features</li>
              <li>• Advanced analytics and insights</li>
              <li>• Priority customer support</li>
              <li>• Enhanced learning content</li>
              <li>• Unlimited pitch submissions</li>
              <li>• Market research tools</li>
            </ul>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/'}
            className="w-full bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white py-4 rounded-2xl font-bold shadow-duolingo hover:shadow-duolingo-hover transition-all flex items-center justify-center space-x-2"
          >
            <Home className="h-5 w-5" />
            <span>Start Using Premium Features</span>
            <ArrowRight className="h-5 w-5" />
          </motion.button>

          <p className="text-xs text-duolingo-gray-500">
            You can manage your subscription anytime from your profile settings.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default SubscriptionSuccess;