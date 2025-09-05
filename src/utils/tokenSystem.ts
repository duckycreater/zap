import { User, TokenTransaction, Achievement, SkillPoints } from '../types';

export interface TokenEarningSource {
  id: string;
  name: string;
  baseAmount: number;
  multiplier: number;
  cooldown?: number; // in minutes
  maxDaily?: number;
  requirements?: {
    level?: number;
    achievements?: string[];
    streak?: number;
  };
}

export const TOKEN_EARNING_SOURCES: TokenEarningSource[] = [
  {
    id: 'daily_login',
    name: 'Daily Login Bonus',
    baseAmount: 10,
    multiplier: 1.0,
    maxDaily: 1
  },
  {
    id: 'lesson_complete',
    name: 'Lesson Completion',
    baseAmount: 5,
    multiplier: 1.2,
    maxDaily: 20
  },
  {
    id: 'quiz_perfect',
    name: 'Perfect Quiz Score',
    baseAmount: 15,
    multiplier: 1.5,
    maxDaily: 10
  },
  {
    id: 'game_victory',
    name: 'Game Victory',
    baseAmount: 8,
    multiplier: 1.3,
    maxDaily: 15
  },
  {
    id: 'daily_challenge',
    name: 'Daily Challenge',
    baseAmount: 25,
    multiplier: 2.0,
    maxDaily: 1
  },
  {
    id: 'streak_bonus',
    name: 'Learning Streak Bonus',
    baseAmount: 5,
    multiplier: 1.1,
    maxDaily: 1,
    requirements: { streak: 3 }
  },
  {
    id: 'achievement_unlock',
    name: 'Achievement Unlocked',
    baseAmount: 20,
    multiplier: 1.8,
    maxDaily: 5
  },
  {
    id: 'social_interaction',
    name: 'Help Other Students',
    baseAmount: 3,
    multiplier: 1.0,
    maxDaily: 10
  },
  {
    id: 'content_creation',
    name: 'Create Learning Content',
    baseAmount: 50,
    multiplier: 2.5,
    maxDaily: 2,
    requirements: { level: 5 }
  },
  {
    id: 'weekly_goal',
    name: 'Weekly Goal Achievement',
    baseAmount: 100,
    multiplier: 3.0,
    maxDaily: 1
  }
];

export const TOKEN_SPENDING_CATEGORIES = {
  ai_features: {
    pitch_analysis: 10,
    ai_coaching: 15,
    market_insights: 20,
    competitor_analysis: 25,
    pitch_generation: 30,
    advanced_feedback: 35,
    personalized_recommendations: 40
  },
  learning_boosts: {
    hint_unlock: 2,
    extra_attempts: 5,
    time_extension: 3,
    difficulty_reduction: 8,
    instant_feedback: 4,
    detailed_explanation: 6
  },
  customization: {
    avatar_unlock: 15,
    theme_unlock: 10,
    badge_showcase: 5,
    profile_decoration: 12,
    custom_celebration: 20
  },
  premium_content: {
    advanced_lessons: 25,
    expert_interviews: 30,
    case_studies: 20,
    industry_reports: 35,
    masterclasses: 50
  },
  social_features: {
    private_messaging: 5,
    group_creation: 15,
    event_hosting: 25,
    mentorship_request: 20,
    collaboration_tools: 30
  }
};

export class TokenManager {
  private static instance: TokenManager;
  private transactions: TokenTransaction[] = [];

  static getInstance(): TokenManager {
    if (!TokenManager.instance) {
      TokenManager.instance = new TokenManager();
    }
    return TokenManager.instance;
  }

  calculateTokenEarning(
    source: TokenEarningSource,
    user: User,
    context?: any
  ): number {
    let amount = source.baseAmount;

    // Apply user multiplier
    amount *= user.tokenMultiplier || 1.0;

    // Apply source multiplier
    amount *= source.multiplier;

    // Streak bonus
    if (user.tokenStreakDays > 0) {
      const streakMultiplier = Math.min(1 + (user.tokenStreakDays * 0.1), 3.0);
      amount *= streakMultiplier;
    }

    // Level bonus
    const levelBonus = Math.min(user.level * 0.05, 1.0);
    amount *= (1 + levelBonus);

    // Subscription bonus
    const subscriptionMultiplier = this.getSubscriptionTokenMultiplier(user.subscriptionStatus);
    amount *= subscriptionMultiplier;

    // Context-specific bonuses
    if (context?.perfectScore) amount *= 1.5;
    if (context?.firstAttempt) amount *= 1.2;
    if (context?.timeBonus) amount *= (1 + context.timeBonus);

    return Math.round(amount);
  }

  private getSubscriptionTokenMultiplier(status: string): number {
    switch (status) {
      case 'enterprise': return 2.5;
      case 'pro': return 2.0;
      case 'starter': return 1.5;
      default: return 1.0;
    }
  }

  async earnTokens(
    user: User,
    sourceId: string,
    context?: any
  ): Promise<{ success: boolean; amount: number; newTotal: number; message: string }> {
    const source = TOKEN_EARNING_SOURCES.find(s => s.id === sourceId);
    if (!source) {
      return { success: false, amount: 0, newTotal: user.aiTokens, message: 'Invalid token source' };
    }

    // Check requirements
    if (source.requirements) {
      if (source.requirements.level && user.level < source.requirements.level) {
        return { success: false, amount: 0, newTotal: user.aiTokens, message: `Requires level ${source.requirements.level}` };
      }
      if (source.requirements.streak && user.tokenStreakDays < source.requirements.streak) {
        return { success: false, amount: 0, newTotal: user.aiTokens, message: `Requires ${source.requirements.streak} day streak` };
      }
    }

    // Check daily limits
    if (source.maxDaily) {
      const todayTransactions = this.getTodayTransactions(user.id, sourceId);
      if (todayTransactions >= source.maxDaily) {
        return { success: false, amount: 0, newTotal: user.aiTokens, message: 'Daily limit reached' };
      }
    }

    const amount = this.calculateTokenEarning(source, user, context);
    const newTotal = user.aiTokens + amount;

    // Record transaction
    const transaction: TokenTransaction = {
      id: Date.now().toString(),
      userId: user.id,
      type: 'earn',
      amount,
      source: sourceId,
      description: source.name,
      timestamp: new Date(),
      metadata: context
    };

    this.transactions.push(transaction);

    return {
      success: true,
      amount,
      newTotal,
      message: `Earned ${amount} tokens from ${source.name}!`
    };
  }

  async spendTokens(
    user: User,
    category: string,
    action: string,
    amount: number,
    description: string
  ): Promise<{ success: boolean; newTotal: number; message: string }> {
    if (user.aiTokens < amount) {
      return {
        success: false,
        newTotal: user.aiTokens,
        message: 'Insufficient tokens'
      };
    }

    const newTotal = user.aiTokens - amount;

    // Record transaction
    const transaction: TokenTransaction = {
      id: Date.now().toString(),
      userId: user.id,
      type: 'spend',
      amount: -amount,
      source: `${category}.${action}`,
      description,
      timestamp: new Date()
    };

    this.transactions.push(transaction);

    return {
      success: true,
      newTotal,
      message: `Spent ${amount} tokens on ${description}`
    };
  }

  private getTodayTransactions(userId: string, sourceId: string): number {
    const today = new Date().toDateString();
    return this.transactions.filter(t => 
      t.userId === userId && 
      t.source === sourceId && 
      t.timestamp.toDateString() === today
    ).length;
  }

  getTokenHistory(userId: string, limit: number = 50): TokenTransaction[] {
    return this.transactions
      .filter(t => t.userId === userId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
  }

  calculateDailyBonus(user: User): number {
    const baseBonus = user.dailyTokenBonus || 10;
    const streakMultiplier = Math.min(1 + (user.tokenStreakDays * 0.1), 3.0);
    const levelBonus = user.level * 2;
    
    return Math.round(baseBonus * streakMultiplier + levelBonus);
  }

  canClaimDailyBonus(user: User): boolean {
    if (!user.lastTokenClaimDate) return true;
    
    const lastClaim = new Date(user.lastTokenClaimDate);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - lastClaim.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays >= 1;
  }

  updateTokenStreak(user: User): number {
    const now = new Date();
    const lastClaim = user.lastTokenClaimDate ? new Date(user.lastTokenClaimDate) : null;
    
    if (!lastClaim) {
      return 1; // First claim
    }
    
    const diffTime = Math.abs(now.getTime() - lastClaim.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      return user.tokenStreakDays + 1; // Continue streak
    } else if (diffDays > 1) {
      return 1; // Reset streak
    }
    
    return user.tokenStreakDays; // Same day, no change
  }
}

export const tokenManager = TokenManager.getInstance();