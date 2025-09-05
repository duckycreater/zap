/*
  # Enhanced Token System and Learning Games

  1. New Tables
    - `token_transactions` - Track all token earning/spending
    - `learning_games` - Store game definitions and metadata
    - `game_scores` - Track user game scores and achievements
    - `daily_challenges` - Daily challenges for users
    - `user_achievements` - Track user achievements and progress

  2. Enhanced Tables
    - Update `profiles` table with new token and gamification fields
    - Add skill points and learning analytics

  3. Security
    - Enable RLS on all new tables
    - Add policies for user data access
*/

-- Add new columns to profiles table
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS token_multiplier DECIMAL DEFAULT 1.0;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS daily_token_bonus INTEGER DEFAULT 10;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS token_streak_days INTEGER DEFAULT 0;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS last_token_claim_date TIMESTAMPTZ;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS gamification_stats JSONB DEFAULT '{
  "totalXP": 0,
  "currentLevelXP": 0,
  "nextLevelXP": 1000,
  "completedChallenges": 0,
  "perfectScores": 0,
  "consecutiveDays": 0,
  "totalPlayTime": 0,
  "favoriteCategory": "",
  "masteredSkills": []
}'::jsonb;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS skill_points JSONB DEFAULT '{
  "business": 0,
  "marketing": 0,
  "finance": 0,
  "technology": 0,
  "creativity": 0,
  "leadership": 0,
  "communication": 0,
  "analytics": 0
}'::jsonb;

-- Token Transactions Table
CREATE TABLE IF NOT EXISTS token_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('earn', 'spend', 'bonus', 'refund')),
  amount INTEGER NOT NULL,
  source TEXT NOT NULL,
  description TEXT NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE token_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own token transactions"
  ON token_transactions
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own token transactions"
  ON token_transactions
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Learning Games Table
CREATE TABLE IF NOT EXISTS learning_games (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('beginner', 'intermediate', 'advanced', 'expert')),
  type TEXT NOT NULL,
  icon TEXT NOT NULL,
  thumbnail TEXT,
  estimated_time INTEGER NOT NULL,
  max_score INTEGER NOT NULL,
  token_reward INTEGER NOT NULL,
  xp_reward INTEGER NOT NULL,
  skill_points JSONB DEFAULT '{}'::jsonb,
  unlock_requirements JSONB DEFAULT '{}'::jsonb,
  game_data JSONB DEFAULT '{}'::jsonb,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE learning_games ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active learning games"
  ON learning_games
  FOR SELECT
  TO public
  USING (active = true);

-- Game Scores Table
CREATE TABLE IF NOT EXISTS game_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  game_id TEXT REFERENCES learning_games(id) ON DELETE CASCADE,
  score INTEGER NOT NULL,
  completion_time INTEGER NOT NULL,
  difficulty TEXT NOT NULL,
  achievements TEXT[] DEFAULT '{}',
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE game_scores ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own game scores"
  ON game_scores
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own game scores"
  ON game_scores
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Daily Challenges Table
CREATE TABLE IF NOT EXISTS daily_challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('quiz', 'game', 'creative', 'social')),
  difficulty TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  requirements JSONB DEFAULT '{}'::jsonb,
  rewards JSONB DEFAULT '{
    "tokens": 25,
    "xp": 100,
    "multiplier": 1.5
  }'::jsonb,
  participants INTEGER DEFAULT 0,
  completion_rate DECIMAL DEFAULT 0.0,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE daily_challenges ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active daily challenges"
  ON daily_challenges
  FOR SELECT
  TO public
  USING (active = true);

-- User Achievements Table
CREATE TABLE IF NOT EXISTS user_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  achievement_id TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  category TEXT NOT NULL,
  rarity TEXT NOT NULL CHECK (rarity IN ('common', 'rare', 'epic', 'legendary')),
  progress INTEGER DEFAULT 0,
  max_progress INTEGER NOT NULL,
  earned BOOLEAN DEFAULT false,
  date_earned TIMESTAMPTZ,
  rewards JSONB DEFAULT '{
    "tokens": 0,
    "xp": 0,
    "badges": []
  }'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own achievements"
  ON user_achievements
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own achievements"
  ON user_achievements
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

-- Challenge Completions Table
CREATE TABLE IF NOT EXISTS challenge_completions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  challenge_id UUID REFERENCES daily_challenges(id) ON DELETE CASCADE,
  completed_at TIMESTAMPTZ DEFAULT now(),
  score INTEGER,
  time_taken INTEGER,
  rewards_claimed JSONB DEFAULT '{}'::jsonb,
  UNIQUE(user_id, challenge_id)
);

ALTER TABLE challenge_completions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own challenge completions"
  ON challenge_completions
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own challenge completions"
  ON challenge_completions
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_token_transactions_user_id ON token_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_token_transactions_created_at ON token_transactions(created_at);
CREATE INDEX IF NOT EXISTS idx_game_scores_user_id ON game_scores(user_id);
CREATE INDEX IF NOT EXISTS idx_game_scores_game_id ON game_scores(game_id);
CREATE INDEX IF NOT EXISTS idx_user_achievements_user_id ON user_achievements(user_id);
CREATE INDEX IF NOT EXISTS idx_challenge_completions_user_id ON challenge_completions(user_id);

-- Insert sample learning games
INSERT INTO learning_games (id, name, description, category, difficulty, type, icon, estimated_time, max_score, token_reward, xp_reward, skill_points, unlock_requirements, game_data) VALUES
('memory_match', 'Business Memory Match', 'Match business terms with their definitions', 'business', 'beginner', 'memory', '🧠', 5, 1000, 15, 100, '{"business": 10, "communication": 5}', '{"level": 1}', '{"timeLimit": 120}'),
('word_puzzle', 'Business Word Puzzle', 'Solve business-related word puzzles', 'business', 'intermediate', 'puzzle', '🧩', 8, 2000, 25, 150, '{"business": 15, "creativity": 10}', '{"level": 2}', '{"timeLimit": 180}'),
('market_sim', 'Market Simulation', 'Buy and sell products in a virtual market', 'finance', 'advanced', 'simulation', '📈', 12, 5000, 40, 250, '{"finance": 20, "analytics": 15, "business": 10}', '{"level": 3}', '{"timeLimit": 300}'),
('pitch_builder', 'Pitch Builder Game', 'Build the perfect business pitch', 'marketing', 'intermediate', 'creative', '🎯', 10, 3000, 30, 200, '{"marketing": 18, "communication": 12, "creativity": 8}', '{"level": 2}', '{"timeLimit": 240}'),
('startup_tycoon', 'Startup Tycoon', 'Build and grow your startup empire', 'business', 'expert', 'strategy', '🏢', 20, 10000, 60, 400, '{"business": 25, "leadership": 20, "finance": 15}', '{"level": 5}', '{"timeLimit": 600}')
ON CONFLICT (id) DO NOTHING;

-- Insert sample daily challenge
INSERT INTO daily_challenges (date, title, description, type, difficulty, requirements, rewards) VALUES
(CURRENT_DATE, 'Business Vocabulary Challenge', 'Test your knowledge of business terms and concepts', 'quiz', 'medium', '{"questions": 10, "category": "business"}', '{"tokens": 50, "xp": 150, "multiplier": 2.0}')
ON CONFLICT (date) DO NOTHING;

-- Function to update user level based on XP
CREATE OR REPLACE FUNCTION update_user_level()
RETURNS TRIGGER AS $$
BEGIN
  -- Calculate new level based on total XP
  NEW.level = GREATEST(1, FLOOR((NEW.gamification_stats->>'totalXP')::INTEGER / 1000) + 1);
  
  -- Update next level XP requirement
  NEW.gamification_stats = jsonb_set(
    NEW.gamification_stats,
    '{nextLevelXP}',
    to_jsonb(NEW.level * 1000)
  );
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to automatically update user level
DROP TRIGGER IF EXISTS trigger_update_user_level ON profiles;
CREATE TRIGGER trigger_update_user_level
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  WHEN (OLD.gamification_stats IS DISTINCT FROM NEW.gamification_stats)
  EXECUTE FUNCTION update_user_level();