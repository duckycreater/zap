import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string | null;
          name: string;
          age: number;
          avatar: string;
          bio: string;
          level: number;
          total_score: number;
          badges: any[];
          learning_progress: {
            completedLessons: string[];
            totalLessonsCompleted: number;
            currentModule: string;
            pointsFromLearning: number;
            quizScores: Record<string, number>;
            perfectQuizzes: number;
          };
          streak_days: number;
          last_active_date: string | null;
          language: string;
          account_type: string;
          investments: any[];
          subscription_status: string | null;
          subscription_expiry: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id: string;
          email?: string | null;
          name: string;
          age?: number;
          avatar?: string;
          bio?: string;
          level?: number;
          total_score?: number;
          badges?: any[];
          learning_progress?: any;
          streak_days?: number;
          last_active_date?: string | null;
          language?: string;
          account_type?: string;
          investments?: any[];
          subscription_status?: string | null;
          subscription_expiry?: string | null;
        };
        Update: {
          id?: string;
          email?: string | null;
          name?: string;
          age?: number;
          avatar?: string;
          bio?: string;
          level?: number;
          total_score?: number;
          badges?: any[];
          learning_progress?: any;
          streak_days?: number;
          last_active_date?: string | null;
          language?: string;
          account_type?: string;
          investments?: any[];
          subscription_status?: string | null;
          subscription_expiry?: string | null;
        };
      };
      pitches: {
        Row: {
          id: string;
          user_id: string | null;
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
          scores: any[] | null;
          total_score: number | null;
          average_score: number | null;
          detailed_analysis: any | null;
          is_prototype: boolean;
          author_name: string | null;
          points_earned: number | null;
          rejected: boolean;
          rejection_reason: string | null;
          images: any[] | null;
          video: string | null;
          funding_goal: number | null;
          current_funding: number;
          investors: any[];
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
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
          points_requested?: number;
          scores?: any[] | null;
          total_score?: number | null;
          average_score?: number | null;
          detailed_analysis?: any | null;
          is_prototype?: boolean;
          author_name?: string | null;
          points_earned?: number | null;
          rejected?: boolean;
          rejection_reason?: string | null;
          images?: any[] | null;
          video?: string | null;
          funding_goal?: number | null;
          current_funding?: number;
          investors?: any[];
        };
        Update: {
          id?: string;
          user_id?: string | null;
          title?: string;
          description?: string;
          category?: string;
          target_audience?: string;
          problem_solved?: string;
          solution?: string;
          unique_feature?: string;
          revenue_projection?: string;
          operations_cost?: string;
          benefits?: string;
          points_requested?: number;
          scores?: any[] | null;
          total_score?: number | null;
          average_score?: number | null;
          detailed_analysis?: any | null;
          is_prototype?: boolean;
          author_name?: string | null;
          points_earned?: number | null;
          rejected?: boolean;
          rejection_reason?: string | null;
          images?: any[] | null;
          video?: string | null;
          funding_goal?: number | null;
          current_funding?: number;
          investors?: any[];
        };
      };
    };
  };
}