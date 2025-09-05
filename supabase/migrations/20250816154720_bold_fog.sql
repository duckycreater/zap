/*
  # Add AI Tokens and Subscription System

  1. New Columns for profiles table
    - `ai_tokens` (integer) - Current AI tokens available
    - `max_ai_tokens` (integer) - Maximum AI tokens per month
    - `token_reset_date` (timestamp) - When tokens were last reset
    - `subscription_features` (jsonb) - Subscription features object
    - `pitches_this_month` (integer) - Number of pitches this month

  2. New Tables
    - `ai_token_usage` - Track AI token usage
    - `subscription_plans` - Available subscription plans

  3. Security
    - Enable RLS on new tables
    - Add policies for user access
*/

-- Add new columns to profiles table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'ai_tokens'
  ) THEN
    ALTER TABLE profiles ADD COLUMN ai_tokens integer DEFAULT 50;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'max_ai_tokens'
  ) THEN
    ALTER TABLE profiles ADD COLUMN max_ai_tokens integer DEFAULT 50;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'token_reset_date'
  ) THEN
    ALTER TABLE profiles ADD COLUMN token_reset_date timestamptz DEFAULT now();
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'subscription_features'
  ) THEN
    ALTER TABLE profiles ADD COLUMN subscription_features jsonb DEFAULT '{
      "maxPitchesPerMonth": 3,
      "aiTokensPerMonth": 50,
      "advancedAnalytics": false,
      "prioritySupport": false,
      "customBranding": false,
      "teamCollaboration": false,
      "exportData": false,
      "aiCoaching": false,
      "competitorAnalysis": false,
      "marketInsights": false
    }'::jsonb;
  END IF;
END $$;

-- Create AI token usage tracking table
CREATE TABLE IF NOT EXISTS ai_token_usage (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  action text NOT NULL,
  tokens_used integer NOT NULL,
  timestamp timestamptz DEFAULT now(),
  pitch_id uuid REFERENCES pitches(id) ON DELETE SET NULL,
  result jsonb,
  created_at timestamptz DEFAULT now()
);

-- Create subscription plans table
CREATE TABLE IF NOT EXISTS subscription_plans (
  id text PRIMARY KEY,
  name text NOT NULL,
  price numeric NOT NULL,
  currency text DEFAULT 'USD',
  interval text NOT NULL CHECK (interval IN ('month', 'year')),
  features jsonb NOT NULL,
  popular boolean DEFAULT false,
  description text,
  stripe_price_id text,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE ai_token_usage ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscription_plans ENABLE ROW LEVEL SECURITY;

-- RLS Policies for ai_token_usage
CREATE POLICY "Users can view their own token usage"
  ON ai_token_usage
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own token usage"
  ON ai_token_usage
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for subscription_plans
CREATE POLICY "Anyone can view active subscription plans"
  ON subscription_plans
  FOR SELECT
  TO public
  USING (active = true);

-- Insert default subscription plans
INSERT INTO subscription_plans (id, name, price, currency, interval, features, popular, description) VALUES
('free', 'Free', 0, 'USD', 'month', '{
  "maxPitchesPerMonth": 3,
  "aiTokensPerMonth": 50,
  "advancedAnalytics": false,
  "prioritySupport": false,
  "customBranding": false,
  "teamCollaboration": false,
  "exportData": false,
  "aiCoaching": false,
  "competitorAnalysis": false,
  "marketInsights": false
}', false, 'Perfect for getting started'),

('starter', 'Starter', 9.99, 'USD', 'month', '{
  "maxPitchesPerMonth": 15,
  "aiTokensPerMonth": 200,
  "advancedAnalytics": true,
  "prioritySupport": false,
  "customBranding": false,
  "teamCollaboration": false,
  "exportData": true,
  "aiCoaching": true,
  "competitorAnalysis": false,
  "marketInsights": true
}', false, 'Great for individual entrepreneurs'),

('pro', 'Pro', 29.99, 'USD', 'month', '{
  "maxPitchesPerMonth": 50,
  "aiTokensPerMonth": 1000,
  "advancedAnalytics": true,
  "prioritySupport": true,
  "customBranding": true,
  "teamCollaboration": true,
  "exportData": true,
  "aiCoaching": true,
  "competitorAnalysis": true,
  "marketInsights": true
}', true, 'Perfect for serious entrepreneurs'),

('enterprise', 'Enterprise', 99.99, 'USD', 'month', '{
  "maxPitchesPerMonth": -1,
  "aiTokensPerMonth": 5000,
  "advancedAnalytics": true,
  "prioritySupport": true,
  "customBranding": true,
  "teamCollaboration": true,
  "exportData": true,
  "aiCoaching": true,
  "competitorAnalysis": true,
  "marketInsights": true
}', false, 'For teams and organizations')
ON CONFLICT (id) DO NOTHING;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_ai_token_usage_user_id ON ai_token_usage(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_token_usage_timestamp ON ai_token_usage(timestamp);
CREATE INDEX IF NOT EXISTS idx_subscription_plans_active ON subscription_plans(active);

-- Function to automatically reset tokens monthly
CREATE OR REPLACE FUNCTION reset_monthly_tokens()
RETURNS void AS $$
BEGIN
  UPDATE profiles 
  SET 
    ai_tokens = max_ai_tokens,
    token_reset_date = now(),
    pitches_this_month = 0
  WHERE 
    token_reset_date < now() - interval '30 days';
END;
$$ LANGUAGE plpgsql;

-- Create a trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_subscription_plans_updated_at
    BEFORE UPDATE ON subscription_plans
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();