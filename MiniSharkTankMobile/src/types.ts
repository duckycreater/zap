export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

export interface Profile {
  id: string;
  email?: string;
  name: string;
  age: number;
  avatar?: string;
  bio?: string;
  level: number;
  total_score: number;
  language: string;
  account_type: string;
  subscription_status: string;
  pitches_this_month: number;
  badges: any[];
  learning_progress: {
    quizScores: Record<string, number>;
    currentModule: string;
    perfectQuizzes: number;
    completedLessons: string[];
    pointsFromLearning: number;
    totalLessonsCompleted: number;
  };
  streak_days: number;
  last_active_date: string;
  created_at: string;
  updated_at: string;
  investments: any[];
  subscription_expiry?: string;
}

export interface Pitch {
  id: string;
  user_id?: string;
  title: string;
  description: string;
  category: string;
  target_audience: string;
  problem_solved: string;
  solution: string;
  unique_feature: string;
  revenue_projection: string;
  operations_cost: string;
  benefits: string;
  points_requested: number;
  scores: any[];
  total_score?: number;
  average_score?: number;
  detailed_analysis?: any;
  is_prototype: boolean;
  author_name?: string;
  points_earned?: number;
  rejected: boolean;
  rejection_reason?: string;
  images: any[];
  video?: string;
  funding_goal?: number;
  current_funding: number;
  investors: any[];
  created_at: string;
  updated_at: string;
}