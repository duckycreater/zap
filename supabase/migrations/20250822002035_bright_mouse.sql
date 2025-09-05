/*
  # Complete Subscription System Enhancement

  1. Enhanced Tables
    - Enhanced subscription_plans with better features
    - Improved stripe_customers with metadata
    - Enhanced stripe_subscriptions with more fields
    - Better stripe_orders with detailed tracking

  2. Security
    - Enhanced RLS policies for all tables
    - Better user data protection
    - Secure subscription management

  3. Performance
    - Optimized indexes for faster queries
    - Better foreign key relationships
    - Efficient data retrieval
*/

-- Enhanced subscription plans with comprehensive features
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'subscription_plans_enhanced') THEN
    CREATE TABLE subscription_plans_enhanced (
      id text PRIMARY KEY,
      name text NOT NULL,
      price numeric NOT NULL,
      currency text DEFAULT 'USD',
      interval text NOT NULL CHECK (interval IN ('month', 'year')),
      features jsonb NOT NULL,
      popular boolean DEFAULT false,
      description text,
      stripe_price_id text UNIQUE,
      active boolean DEFAULT true,
      sort_order integer DEFAULT 0,
      created_at timestamptz DEFAULT now(),
      updated_at timestamptz DEFAULT now()
    );
  END IF;
END $$;

-- Insert comprehensive subscription plans
INSERT INTO subscription_plans_enhanced (id, name, price, currency, interval, features, popular, description, stripe_price_id, sort_order) VALUES
('starter_month', 'Starter', 0, 'USD', 'month', 
 '{"maxPitchesPerMonth": 3, "aiTokensPerMonth": 50, "advancedAnalytics": false, "prioritySupport": false, "customBranding": false, "teamCollaboration": false, "exportData": false, "aiCoaching": false, "competitorAnalysis": false, "marketInsights": false}', 
 false, 'Great for individual entrepreneurs', 'price_starter_month_0', 1),
('starter_year', 'Starter', 19.99, 'USD', 'year', 
 '{"maxPitchesPerMonth": 15, "aiTokensPerMonth": 200, "advancedAnalytics": true, "prioritySupport": false, "customBranding": false, "teamCollaboration": false, "exportData": true, "aiCoaching": true, "competitorAnalysis": false, "marketInsights": true}', 
 false, 'Great for individual entrepreneurs', 'price_starter_year_19', 2),
('pro_month', 'Pro', 9.99, 'USD', 'month', 
 '{"maxPitchesPerMonth": 50, "aiTokensPerMonth": 1000, "advancedAnalytics": true, "prioritySupport": true, "customBranding": true, "teamCollaboration": true, "exportData": true, "aiCoaching": true, "competitorAnalysis": true, "marketInsights": true}', 
 false, 'Perfect for serious entrepreneurs', 'price_pro_month_9', 3),
('pro_year', 'Pro', 99.99, 'USD', 'year', 
 '{"maxPitchesPerMonth": 50, "aiTokensPerMonth": 1000, "advancedAnalytics": true, "prioritySupport": true, "customBranding": true, "teamCollaboration": true, "exportData": true, "aiCoaching": true, "competitorAnalysis": true, "marketInsights": true}', 
 true, 'Perfect for serious entrepreneurs', 'price_pro_year_99', 4),
('enterprise_month', 'Enterprise', 19.99, 'USD', 'month', 
 '{"maxPitchesPerMonth": -1, "aiTokensPerMonth": 5000, "advancedAnalytics": true, "prioritySupport": true, "customBranding": true, "teamCollaboration": true, "exportData": true, "aiCoaching": true, "competitorAnalysis": true, "marketInsights": true}', 
 false, 'For teams and organizations', 'price_enterprise_month_19', 5),
('enterprise_year', 'Enterprise', 199.99, 'USD', 'year', 
 '{"maxPitchesPerMonth": -1, "aiTokensPerMonth": 5000, "advancedAnalytics": true, "prioritySupport": true, "customBranding": true, "teamCollaboration": true, "exportData": true, "aiCoaching": true, "competitorAnalysis": true, "marketInsights": true}', 
 false, 'For teams and organizations', 'price_enterprise_year_199', 6)
ON CONFLICT (id) DO UPDATE SET
  price = EXCLUDED.price,
  features = EXCLUDED.features,
  description = EXCLUDED.description,
  stripe_price_id = EXCLUDED.stripe_price_id,
  updated_at = now();

-- Enhanced stripe_customers with metadata
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'stripe_customers' AND column_name = 'metadata') THEN
    ALTER TABLE stripe_customers ADD COLUMN metadata jsonb DEFAULT '{}';
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'stripe_customers' AND column_name = 'name') THEN
    ALTER TABLE stripe_customers ADD COLUMN name text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'stripe_customers' AND column_name = 'phone') THEN
    ALTER TABLE stripe_customers ADD COLUMN phone text;
  END IF;
END $$;

-- Enhanced stripe_subscriptions with more tracking
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'stripe_subscriptions' AND column_name = 'trial_start') THEN
    ALTER TABLE stripe_subscriptions ADD COLUMN trial_start bigint;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'stripe_subscriptions' AND column_name = 'trial_end') THEN
    ALTER TABLE stripe_subscriptions ADD COLUMN trial_end bigint;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'stripe_subscriptions' AND column_name = 'canceled_at') THEN
    ALTER TABLE stripe_subscriptions ADD COLUMN canceled_at bigint;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'stripe_subscriptions' AND column_name = 'metadata') THEN
    ALTER TABLE stripe_subscriptions ADD COLUMN metadata jsonb DEFAULT '{}';
  END IF;
END $$;

-- Enhanced stripe_orders with better tracking
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'stripe_orders' AND column_name = 'metadata') THEN
    ALTER TABLE stripe_orders ADD COLUMN metadata jsonb DEFAULT '{}';
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'stripe_orders' AND column_name = 'shipping_cost') THEN
    ALTER TABLE stripe_orders ADD COLUMN shipping_cost bigint DEFAULT 0;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'stripe_orders' AND column_name = 'tax_amount') THEN
    ALTER TABLE stripe_orders ADD COLUMN tax_amount bigint DEFAULT 0;
  END IF;
END $$;

-- Create subscription analytics view
CREATE OR REPLACE VIEW subscription_analytics AS
SELECT 
  sp.name as plan_name,
  sp.interval,
  sp.price,
  COUNT(ss.id) as active_subscriptions,
  SUM(sp.price) as monthly_revenue,
  AVG(EXTRACT(EPOCH FROM (now() - ss.created_at))/86400) as avg_subscription_age_days
FROM subscription_plans_enhanced sp
LEFT JOIN stripe_subscriptions ss ON sp.stripe_price_id = ss.price_id 
  AND ss.status IN ('active', 'trialing')
  AND ss.deleted_at IS NULL
WHERE sp.active = true
GROUP BY sp.id, sp.name, sp.interval, sp.price
ORDER BY sp.sort_order;

-- Create user subscription summary view
CREATE OR REPLACE VIEW user_subscription_summary AS
SELECT 
  sc.user_id,
  sc.customer_id,
  ss.subscription_id,
  ss.status as subscription_status,
  sp.name as plan_name,
  sp.interval,
  sp.price,
  sp.features,
  ss.current_period_start,
  ss.current_period_end,
  ss.cancel_at_period_end,
  ss.trial_start,
  ss.trial_end,
  ss.payment_method_brand,
  ss.payment_method_last4,
  CASE 
    WHEN ss.trial_end IS NOT NULL AND ss.trial_end > EXTRACT(EPOCH FROM now()) THEN true
    ELSE false
  END as is_trial,
  CASE 
    WHEN ss.current_period_end IS NOT NULL AND ss.current_period_end < EXTRACT(EPOCH FROM now()) THEN true
    ELSE false
  END as is_expired
FROM stripe_customers sc
LEFT JOIN stripe_subscriptions ss ON sc.customer_id = ss.customer_id AND ss.deleted_at IS NULL
LEFT JOIN subscription_plans_enhanced sp ON ss.price_id = sp.stripe_price_id
WHERE sc.deleted_at IS NULL;

-- Enhanced RLS policies
ALTER TABLE subscription_plans_enhanced ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active subscription plans"
  ON subscription_plans_enhanced
  FOR SELECT
  TO public
  USING (active = true);

-- Update existing RLS policies for better security
DROP POLICY IF EXISTS "Users can view their own subscription data" ON stripe_subscriptions;
CREATE POLICY "Users can view their own subscription data"
  ON stripe_subscriptions
  FOR SELECT
  TO authenticated
  USING (
    customer_id IN (
      SELECT customer_id 
      FROM stripe_customers 
      WHERE user_id = auth.uid() AND deleted_at IS NULL
    ) AND deleted_at IS NULL
  );

DROP POLICY IF EXISTS "Users can view their own order data" ON stripe_orders;
CREATE POLICY "Users can view their own order data"
  ON stripe_orders
  FOR SELECT
  TO authenticated
  USING (
    customer_id IN (
      SELECT customer_id 
      FROM stripe_customers 
      WHERE user_id = auth.uid() AND deleted_at IS NULL
    ) AND deleted_at IS NULL
  );

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_subscription_plans_enhanced_active ON subscription_plans_enhanced(active) WHERE active = true;
CREATE INDEX IF NOT EXISTS idx_subscription_plans_enhanced_interval ON subscription_plans_enhanced(interval);
CREATE INDEX IF NOT EXISTS idx_subscription_plans_enhanced_price_id ON subscription_plans_enhanced(stripe_price_id);

CREATE INDEX IF NOT EXISTS idx_stripe_subscriptions_status ON stripe_subscriptions(status) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_stripe_subscriptions_period_end ON stripe_subscriptions(current_period_end) WHERE deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_stripe_orders_status ON stripe_orders(status) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_stripe_orders_created_at ON stripe_orders(created_at) WHERE deleted_at IS NULL;

-- Function to update subscription features in user profile
CREATE OR REPLACE FUNCTION update_user_subscription_features()
RETURNS TRIGGER AS $$
BEGIN
  -- Update user profile with new subscription features when subscription changes
  IF TG_OP = 'UPDATE' AND (OLD.status IS DISTINCT FROM NEW.status OR OLD.price_id IS DISTINCT FROM NEW.price_id) THEN
    UPDATE profiles 
    SET 
      subscription_status = CASE 
        WHEN NEW.status = 'active' THEN 
          COALESCE((SELECT name FROM subscription_plans_enhanced WHERE stripe_price_id = NEW.price_id), 'free')
        ELSE 'free'
      END,
      subscription_features = CASE 
        WHEN NEW.status = 'active' THEN 
          COALESCE((SELECT features FROM subscription_plans_enhanced WHERE stripe_price_id = NEW.price_id), 
                   '{"maxPitchesPerMonth": 3, "aiTokensPerMonth": 50, "advancedAnalytics": false, "prioritySupport": false, "customBranding": false, "teamCollaboration": false, "exportData": false, "aiCoaching": false, "competitorAnalysis": false, "marketInsights": false}')
        ELSE '{"maxPitchesPerMonth": 3, "aiTokensPerMonth": 50, "advancedAnalytics": false, "prioritySupport": false, "customBranding": false, "teamCollaboration": false, "exportData": false, "aiCoaching": false, "competitorAnalysis": false, "marketInsights": false}'
      END,
      max_ai_tokens = CASE 
        WHEN NEW.status = 'active' THEN 
          COALESCE((SELECT (features->>'aiTokensPerMonth')::integer FROM subscription_plans_enhanced WHERE stripe_price_id = NEW.price_id), 50)
        ELSE 50
      END,
      ai_tokens = CASE 
        WHEN NEW.status = 'active' AND OLD.status != 'active' THEN 
          COALESCE((SELECT (features->>'aiTokensPerMonth')::integer FROM subscription_plans_enhanced WHERE stripe_price_id = NEW.price_id), 50)
        ELSE ai_tokens
      END,
      updated_at = now()
    WHERE id = (SELECT user_id FROM stripe_customers WHERE customer_id = NEW.customer_id);
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic subscription feature updates
DROP TRIGGER IF EXISTS trigger_update_user_subscription_features ON stripe_subscriptions;
CREATE TRIGGER trigger_update_user_subscription_features
  AFTER UPDATE ON stripe_subscriptions
  FOR EACH ROW
  EXECUTE FUNCTION update_user_subscription_features();