import { SubscriptionPlan, SubscriptionFeatures } from '../types';
import { STRIPE_PRODUCTS, getBestValueProducts } from '../stripe-config';

// Convert Stripe products to subscription plans
export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  // Free plan (not in Stripe)
  {
    id: 'free',
    name: 'Free',
    price: 0,
    currency: 'USD',
    interval: 'month',
    description: 'Perfect for getting started',
    features: {
      maxPitchesPerMonth: 3,
      aiTokensPerMonth: 50,
      advancedAnalytics: false,
      prioritySupport: false,
      customBranding: false,
      teamCollaboration: false,
      exportData: false,
      aiCoaching: false,
      competitorAnalysis: false,
      marketInsights: false,
    }
  },
  // Map Stripe products to subscription plans
  ...getBestValueProducts().map(product => ({
    id: product.name.toLowerCase(),
    name: product.name,
    price: product.price,
    currency: product.currency,
    interval: product.interval || 'month',
    description: product.description,
    popular: product.popular || false,
    stripePriceId: product.priceId,
    features: getFeaturesByPlan(product.name)
  }))
];

function getFeaturesByPlan(planName: string): SubscriptionFeatures {
  switch (planName.toLowerCase()) {
    case 'starter':
      return {
        maxPitchesPerMonth: 15,
        aiTokensPerMonth: 200,
        advancedAnalytics: true,
        prioritySupport: false,
        customBranding: false,
        teamCollaboration: false,
        exportData: true,
        aiCoaching: true,
        competitorAnalysis: false,
        marketInsights: true,
      };
    case 'pro':
      return {
        maxPitchesPerMonth: 50,
        aiTokensPerMonth: 1000,
        advancedAnalytics: true,
        prioritySupport: true,
        customBranding: true,
        teamCollaboration: true,
        exportData: true,
        aiCoaching: true,
        competitorAnalysis: true,
        marketInsights: true,
      };
    case 'enterprise':
      return {
        maxPitchesPerMonth: -1, // Unlimited
        aiTokensPerMonth: 5000,
        advancedAnalytics: true,
        prioritySupport: true,
        customBranding: true,
        teamCollaboration: true,
        exportData: true,
        aiCoaching: true,
        competitorAnalysis: true,
        marketInsights: true,
      };
    default:
      return {
        maxPitchesPerMonth: 3,
        aiTokensPerMonth: 50,
        advancedAnalytics: false,
        prioritySupport: false,
        customBranding: false,
        teamCollaboration: false,
        exportData: false,
        aiCoaching: false,
        competitorAnalysis: false,
        marketInsights: false,
      };
  }
}

export const AI_TOKEN_COSTS = {
  pitch_analysis: 10,
  ai_coaching: 15,
  market_insights: 20,
  competitor_analysis: 25,
  pitch_generation: 30,
};

export function getSubscriptionPlan(planId: string): SubscriptionPlan | undefined {
  return SUBSCRIPTION_PLANS.find(plan => plan.id === planId);
}

export function canUseFeature(user: any, feature: keyof SubscriptionFeatures): boolean {
  const plan = getSubscriptionPlan(user.subscriptionStatus);
  if (!plan) return false;
  
  const featureValue = plan.features[feature];
  return typeof featureValue === 'boolean' ? featureValue : true;
}

export function hasEnoughTokens(user: any, action: keyof typeof AI_TOKEN_COSTS): boolean {
  const cost = AI_TOKEN_COSTS[action];
  return user.aiTokens >= cost;
}

export function calculateTokenRefill(user: any): number {
  const plan = getSubscriptionPlan(user.subscriptionStatus);
  if (!plan) return 0;
  
  const now = new Date();
  const resetDate = new Date(user.tokenResetDate);
  
  // If it's been a month since last reset, refill tokens
  if (now.getTime() - resetDate.getTime() >= 30 * 24 * 60 * 60 * 1000) {
    return plan.features.aiTokensPerMonth;
  }
  
  return 0;
}

export function formatPrice(price: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(price);
}