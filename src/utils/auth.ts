import { supabase } from '../lib/supabase';
import { User } from '../types';
import { v4 as uuidv4 } from 'uuid';

// Rate limit tracking
let lastEmailRequestTime = 0;
const EMAIL_RATE_LIMIT_DELAY = 60000; // 60 seconds in milliseconds

export const checkEmailRateLimit = (): { canSend: boolean; waitTime: number } => {
  const now = Date.now();
  const timeSinceLastRequest = now - lastEmailRequestTime;
  const remainingWait = EMAIL_RATE_LIMIT_DELAY - timeSinceLastRequest;
  
  return {
    canSend: timeSinceLastRequest >= EMAIL_RATE_LIMIT_DELAY,
    waitTime: Math.max(0, Math.ceil(remainingWait / 1000))
  };
};

export const updateEmailRequestTime = () => {
  lastEmailRequestTime = Date.now();
};

export const signUp = async (email: string, password: string, name: string, age: number) => {
  try {
    // Additional client-side validation
    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters long');
    }
    
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])/.test(password)) {
      throw new Error('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character');
    }
    
    if (name.trim().length < 2) {
      throw new Error('Name must be at least 2 characters long');
    }
    
    if (age < 13 || age > 25) {
      throw new Error('Age must be between 13 and 25');
    }

    const rateLimit = checkEmailRateLimit();
    if (!rateLimit.canSend) {
      throw new Error(`Please wait ${rateLimit.waitTime} seconds before requesting another email.`);
    }

    updateEmailRequestTime();
    
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          age
        }
      }
    });

    if (error) {
      if (error.message.includes('rate_limit') || error.message.includes('rate limit')) {
        throw new Error('Too many requests. Please wait a moment before trying again.');
      }
      throw error;
    }

    if (data.user) {
      // Create profile
      const profile = await createUserProfile(data.user.id, email, name, age);
      return profile;
    }

    return null;
  } catch (error: any) {
    console.error('Sign up error:', error);
    throw error;
  }
};

export const signIn = async (email: string, password: string) => {
  try {
    // Basic client-side validation
    if (!email || !password) {
      throw new Error('Email and password are required');
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Please enter a valid email address');
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      if (error.message.includes('rate_limit') || error.message.includes('rate limit')) {
        throw new Error('Too many login attempts. Please wait a moment before trying again.');
      }
      throw error;
    }

    if (data.user) {
      const profile = await getUserProfile(data.user.id);
      return profile;
    }

    return null;
  } catch (error: any) {
    console.error('Sign in error:', error);
    throw error;
  }
};

export const resetPassword = async (email: string) => {
  try {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Please enter a valid email address');
    }

    const rateLimit = checkEmailRateLimit();
    if (!rateLimit.canSend) {
      throw new Error(`Please wait ${rateLimit.waitTime} seconds before requesting another password reset email.`);
    }

    updateEmailRequestTime();

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`
    });

    if (error) {
      if (error.message.includes('rate_limit') || error.message.includes('rate limit')) {
        throw new Error('Too many password reset requests. Please wait a moment before trying again.');
      }
      throw error;
    }

    return { success: true };
  } catch (error: any) {
    console.error('Password reset error:', error);
    throw error;
  }
};

export const getCurrentSession = async (): Promise<User | null> => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (session?.user) {
      const profile = await getUserProfile(session.user.id);
      return profile;
    }
    
    return null;
  } catch (error) {
    console.error('Error getting current session:', error);
    return null;
  }
};

export const logout = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }
};

const createUserProfile = async (userId: string, email: string, name: string, age: number): Promise<User> => {
  try {
    const defaultBadges = [
      { id: '1', name: 'First Pitch', description: 'Submit your first pitch', icon: '🎯', earned: false },
      { id: '2', name: 'High Scorer', description: 'Get a score above 80', icon: '⭐', earned: false },
      { id: '3', name: 'Eco Warrior', description: 'Submit an environmental pitch', icon: '🌱', earned: false },
      { id: '4', name: 'Tech Genius', description: 'Submit a technology pitch', icon: '💻', earned: false },
      { id: '5', name: 'Social Impact', description: 'Submit a social impact pitch', icon: '❤️', earned: false },
      { id: '6', name: 'Perfect Score', description: 'Get a score of 95 or higher', icon: '🏆', earned: false },
      { id: '7', name: 'Learning Enthusiast', description: 'Complete 15 lessons', icon: '📚', earned: false },
      { id: '8', name: 'Streak Master', description: 'Maintain a 7-day streak', icon: '🔥', earned: false },
      { id: '9', name: 'Quiz Champion', description: 'Get perfect scores on 3 quizzes', icon: '🧠', earned: false },
      { id: '10', name: 'Investor', description: 'Make your first investment', icon: '💰', earned: false }
    ];

    const defaultLearningProgress = {
      completedLessons: [],
      totalLessonsCompleted: 0,
      currentModule: 'basics',
      pointsFromLearning: 0,
      quizScores: {},
      perfectQuizzes: 0
    };

    const defaultSubscriptionFeatures = {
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
    const profile = {
      id: userId,
      email,
      name,
      age,
      avatar: '',
      bio: '',
      level: 1,
      total_score: 0,
      ai_tokens: 50,
      max_ai_tokens: 50,
      token_reset_date: new Date().toISOString(),
      badges: defaultBadges,
      learning_progress: defaultLearningProgress,
      streak_days: 0,
      last_active_date: new Date().toISOString(),
      language: 'en',
      account_type: 'student',
      investments: [],
      subscription_status: 'free',
      subscription_expiry: null,
      subscription_features: defaultSubscriptionFeatures,
      pitches_this_month: 0
    };

    const { data, error } = await supabase
      .from('profiles')
      .insert([profile])
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      email: data.email,
      name: data.name,
      age: data.age,
      avatar: data.avatar,
      bio: data.bio,
      level: data.level,
      totalScore: data.total_score,
      aiTokens: data.ai_tokens,
      maxAiTokens: data.max_ai_tokens,
      tokenResetDate: new Date(data.token_reset_date),
      badges: data.badges,
      learningProgress: data.learning_progress,
      streakDays: data.streak_days,
      lastActiveDate: data.last_active_date ? new Date(data.last_active_date) : new Date(),
      language: data.language,
      accountType: data.account_type,
      investments: data.investments,
      subscriptionStatus: data.subscription_status,
      subscriptionExpiry: data.subscription_expiry ? new Date(data.subscription_expiry) : null,
      subscriptionFeatures: data.subscription_features
    };
  } catch (error) {
    console.error('Error creating user profile:', error);
    throw error;
  }
};

const getUserProfile = async (userId: string): Promise<User | null> => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        // Profile doesn't exist, this shouldn't happen but handle gracefully
        return null;
      }
      throw error;
    }

    return {
      id: data.id,
      email: data.email,
      name: data.name,
      age: data.age,
      avatar: data.avatar,
      bio: data.bio,
      level: data.level,
      totalScore: data.total_score,
      aiTokens: data.ai_tokens || 50,
      maxAiTokens: data.max_ai_tokens || 50,
      tokenResetDate: data.token_reset_date ? new Date(data.token_reset_date) : new Date(),
      badges: data.badges,
      learningProgress: data.learning_progress,
      streakDays: data.streak_days,
      lastActiveDate: data.last_active_date ? new Date(data.last_active_date) : new Date(),
      language: data.language,
      accountType: data.account_type,
      investments: data.investments,
      subscriptionStatus: data.subscription_status,
      subscriptionExpiry: data.subscription_expiry ? new Date(data.subscription_expiry) : null,
      subscriptionFeatures: data.subscription_features || {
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
    };
  } catch (error) {
    console.error('Error getting user profile:', error);
    return null;
  }
};

export const updateUser = async (user: User): Promise<User> => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .update({
        name: user.name,
        age: user.age,
        avatar: user.avatar,
        bio: user.bio,
        level: user.level,
        total_score: user.totalScore,
        ai_tokens: user.aiTokens,
        max_ai_tokens: user.maxAiTokens,
        token_reset_date: user.tokenResetDate.toISOString(),
        badges: user.badges,
        learning_progress: user.learningProgress,
        streak_days: user.streakDays,
        last_active_date: new Date().toISOString(),
        language: user.language,
        account_type: user.accountType,
        investments: user.investments,
        subscription_status: user.subscriptionStatus,
        subscription_expiry: user.subscriptionExpiry?.toISOString() || null,
        subscription_features: user.subscriptionFeatures,
        pitches_this_month: user.pitchesThisMonth || 0
      })
      .eq('id', user.id)
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      email: data.email,
      name: data.name,
      age: data.age,
      avatar: data.avatar,
      bio: data.bio,
      level: data.level,
      totalScore: data.total_score,
      aiTokens: data.ai_tokens,
      maxAiTokens: data.max_ai_tokens,
      tokenResetDate: new Date(data.token_reset_date),
      badges: data.badges,
      learningProgress: data.learning_progress,
      streakDays: data.streak_days,
      lastActiveDate: new Date(data.last_active_date),
      language: data.language,
      accountType: data.account_type,
      investments: data.investments,
      subscriptionStatus: data.subscription_status,
      subscriptionExpiry: data.subscription_expiry ? new Date(data.subscription_expiry) : null,
      subscriptionFeatures: data.subscription_features
    };
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
};

export const savePitch = async (pitch: any) => {
  try {
    const pitchId = uuidv4(); // Generate a valid UUID for the id
    const { data, error } = await supabase
      .from('pitches')
      .insert([{
        id: pitchId,
        user_id: pitch.userId,
        title: pitch.title,
        description: pitch.description,
        category: pitch.category,
        target_audience: pitch.targetAudience,
        problem_solved: pitch.problemSolved,
        solution: pitch.solution,
        unique_feature: pitch.uniqueFeature,
        revenue_projection: pitch.revenueProjection,
        operations_cost: pitch.operationsCost,
        benefits: pitch.benefits,
        points_requested: pitch.pointsRequested,
        scores: pitch.scores,
        total_score: pitch.totalScore,
        average_score: pitch.averageScore,
        detailed_analysis: pitch.detailedAnalysis,
        is_prototype: pitch.isPrototype || false,
        author_name: pitch.authorName,
        points_earned: pitch.pointsEarned,
        rejected: pitch.rejected || false,
        rejection_reason: pitch.rejectionReason,
        images: pitch.images || [],
        video: pitch.video,
        funding_goal: pitch.fundingGoal,
        current_funding: pitch.currentFunding || 0,
        investors: pitch.investors || [],
        attachment_url: pitch.attachmentUrl
      }])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error saving pitch:', error);
    throw error;
  }
};

export const updatePitch = async (pitch: any) => {
  try {
    const { data, error } = await supabase
      .from('pitches')
      .update({
        scores: pitch.scores,
        total_score: pitch.totalScore,
        average_score: pitch.averageScore,
        detailed_analysis: pitch.detailedAnalysis,
        points_earned: pitch.pointsEarned,
        rejected: pitch.rejected,
        rejection_reason: pitch.rejectionReason,
        current_funding: pitch.currentFunding,
        investors: pitch.investors
      })
      .eq('id', pitch.id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error updating pitch:', error);
    throw error;
  }
};

export const loadUserPitches = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from('pitches')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return data.map(pitch => ({
      id: pitch.id,
      userId: pitch.user_id,
      title: pitch.title,
      description: pitch.description,
      category: pitch.category,
      targetAudience: pitch.target_audience,
      problemSolved: pitch.problem_solved,
      solution: pitch.solution,
      uniqueFeature: pitch.unique_feature,
      revenueProjection: pitch.revenue_projection,
      operationsCost: pitch.operations_cost,
      benefits: pitch.benefits,
      pointsRequested: pitch.points_requested,
      scores: pitch.scores || [],
      totalScore: pitch.total_score,
      averageScore: pitch.average_score,
      detailedAnalysis: pitch.detailed_analysis,
      isPrototype: pitch.is_prototype,
      authorName: pitch.author_name,
      pointsEarned: pitch.points_earned,
      rejected: pitch.rejected,
      rejectionReason: pitch.rejection_reason,
      images: pitch.images || [],
      video: pitch.video,
      fundingGoal: pitch.funding_goal,
      currentFunding: pitch.current_funding,
      investors: pitch.investors || [],
      createdAt: new Date(pitch.created_at),
      updatedAt: new Date(pitch.updated_at),
      attachmentUrl: pitch.attachment_url
    }));
  } catch (error) {
    console.error('Error loading user pitches:', error);
    return [];
  }
};

export const loadAllPitches = async () => {
  try {
    const { data, error } = await supabase
      .from('pitches')
      .select('*')
      .eq('rejected', false)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return data.map(pitch => ({
      id: pitch.id,
      userId: pitch.user_id,
      title: pitch.title,
      description: pitch.description,
      category: pitch.category,
      targetAudience: pitch.target_audience,
      problemSolved: pitch.problem_solved,
      solution: pitch.solution,
      uniqueFeature: pitch.unique_feature,
      revenueProjection: pitch.revenue_projection,
      operationsCost: pitch.operations_cost,
      benefits: pitch.benefits,
      pointsRequested: pitch.points_requested,
      scores: pitch.scores || [],
      totalScore: pitch.total_score,
      averageScore: pitch.average_score,
      detailedAnalysis: pitch.detailed_analysis,
      isPrototype: pitch.is_prototype,
      authorName: pitch.author_name,
      pointsEarned: pitch.points_earned,
      rejected: pitch.rejected,
      rejectionReason: pitch.rejection_reason,
      images: pitch.images || [],
      video: pitch.video,
      fundingGoal: pitch.funding_goal,
      currentFunding: pitch.current_funding,
      investors: pitch.investors || [],
      createdAt: new Date(pitch.created_at),
      updatedAt: new Date(pitch.updated_at),
      attachmentUrl: pitch.attachment_url
    }));
  } catch (error) {
    console.error('Error loading all pitches:', error);
    return [];
  }
};

export const uploadAttachment = async (file: File, userId: string): Promise<string> => {
  try {
    // Create unique file path
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
    const filePath = `${userId}/${fileName}`;

    // Upload to storage bucket (create 'pitch-attachments' bucket in Supabase if not exists)
    const { error: uploadError } = await supabase.storage
      .from('pitch-attachments')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) throw uploadError;

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('pitch-attachments')
      .getPublicUrl(filePath);

    if (!publicUrl) throw new Error('Failed to get public URL');

    return publicUrl;
  } catch (error) {
    console.error('Error uploading attachment:', error);
    throw error;
  }
};