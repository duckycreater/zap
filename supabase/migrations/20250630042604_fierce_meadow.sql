/*
  # Fix handle_new_user trigger function

  1. Updates
    - Fix the `handle_new_user` trigger function to properly handle all required fields
    - Ensure all NOT NULL columns have proper defaults or values
    - Handle the `pitches_this_month` field that was missing
    - Properly cast data types from raw_user_meta_data

  2. Security
    - Maintains existing RLS policies
    - Ensures trigger runs with proper permissions
*/

-- Drop and recreate the handle_new_user function
DROP FUNCTION IF EXISTS handle_new_user() CASCADE;

CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (
    id,
    email,
    name,
    age,
    avatar,
    bio,
    level,
    total_score,
    language,
    account_type,
    subscription_status,
    pitches_this_month,
    badges,
    learning_progress,
    streak_days,
    last_active_date,
    investments,
    subscription_expiry,
    created_at,
    updated_at
  )
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', 'User'),
    COALESCE((NEW.raw_user_meta_data->>'age')::integer, 18),
    COALESCE(NEW.raw_user_meta_data->>'avatar', ''),
    COALESCE(NEW.raw_user_meta_data->>'bio', ''),
    COALESCE((NEW.raw_user_meta_data->>'level')::integer, 1),
    COALESCE((NEW.raw_user_meta_data->>'total_score')::integer, 0),
    COALESCE(NEW.raw_user_meta_data->>'language', 'en'),
    COALESCE(NEW.raw_user_meta_data->>'account_type', 'student'),
    COALESCE(NEW.raw_user_meta_data->>'subscription_status', 'free'),
    0, -- pitches_this_month
    COALESCE((NEW.raw_user_meta_data->>'badges')::jsonb, '[]'::jsonb),
    COALESCE(
      (NEW.raw_user_meta_data->>'learning_progress')::jsonb,
      '{"quizScores": {}, "currentModule": "basics", "perfectQuizzes": 0, "completedLessons": [], "pointsFromLearning": 0, "totalLessonsCompleted": 0}'::jsonb
    ),
    COALESCE((NEW.raw_user_meta_data->>'streak_days')::integer, 0),
    COALESCE((NEW.raw_user_meta_data->>'last_active_date')::timestamptz, now()),
    COALESCE((NEW.raw_user_meta_data->>'investments')::jsonb, '[]'::jsonb),
    CASE 
      WHEN NEW.raw_user_meta_data->>'subscription_expiry' IS NOT NULL 
      THEN (NEW.raw_user_meta_data->>'subscription_expiry')::timestamptz
      ELSE NULL
    END,
    now(),
    now()
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Recreate the trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();