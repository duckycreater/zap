/*
  # Fix profiles table defaults and constraints

  1. Updates
    - Add proper default values for all required columns
    - Ensure all NOT NULL columns have appropriate defaults
    - Fix any missing constraints

  2. Security
    - Maintain existing RLS policies
    - No changes to security model
*/

-- Add default values for columns that might be missing them
DO $$
BEGIN
  -- Update pitches_this_month default if not set
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' 
    AND column_name = 'pitches_this_month' 
    AND column_default IS NOT NULL
  ) THEN
    ALTER TABLE profiles ALTER COLUMN pitches_this_month SET DEFAULT 0;
  END IF;

  -- Ensure badges has proper default
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' 
    AND column_name = 'badges' 
    AND column_default = '''[]''::jsonb'
  ) THEN
    ALTER TABLE profiles ALTER COLUMN badges SET DEFAULT '[]'::jsonb;
  END IF;

  -- Ensure learning_progress has proper default
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' 
    AND column_name = 'learning_progress' 
    AND column_default LIKE '%quizScores%'
  ) THEN
    ALTER TABLE profiles ALTER COLUMN learning_progress SET DEFAULT '{"quizScores": {}, "currentModule": "basics", "perfectQuizzes": 0, "completedLessons": [], "pointsFromLearning": 0, "totalLessonsCompleted": 0}'::jsonb;
  END IF;

  -- Add missing columns if they don't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' AND column_name = 'investments'
  ) THEN
    ALTER TABLE profiles ADD COLUMN investments jsonb DEFAULT '[]'::jsonb;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' AND column_name = 'subscription_expiry'
  ) THEN
    ALTER TABLE profiles ADD COLUMN subscription_expiry timestamptz;
  END IF;
END $$;

-- Update any existing NULL values to proper defaults
UPDATE profiles SET 
  badges = '[]'::jsonb WHERE badges IS NULL;

UPDATE profiles SET 
  learning_progress = '{"quizScores": {}, "currentModule": "basics", "perfectQuizzes": 0, "completedLessons": [], "pointsFromLearning": 0, "totalLessonsCompleted": 0}'::jsonb 
  WHERE learning_progress IS NULL;

UPDATE profiles SET 
  level = 1 WHERE level IS NULL;

UPDATE profiles SET 
  total_score = 0 WHERE total_score IS NULL;

UPDATE profiles SET 
  streak_days = 0 WHERE streak_days IS NULL;

UPDATE profiles SET 
  pitches_this_month = 0 WHERE pitches_this_month IS NULL;

UPDATE profiles SET 
  investments = '[]'::jsonb WHERE investments IS NULL;

UPDATE profiles SET 
  language = 'en' WHERE language IS NULL;

UPDATE profiles SET 
  account_type = 'student' WHERE account_type IS NULL;

UPDATE profiles SET 
  subscription_status = 'free' WHERE subscription_status IS NULL;

UPDATE profiles SET 
  avatar = '😊' WHERE avatar IS NULL OR avatar = '';

UPDATE profiles SET 
  bio = '' WHERE bio IS NULL;