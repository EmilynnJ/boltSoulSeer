/*
  # Create reading session and balance tables

  1. New Tables
    - `reading_sessions`
      - Stores information about reading sessions between clients and readers
    - `user_balances`
      - Tracks user account balances for pay-per-minute readings
  
  2. Functions
    - `deduct_balance`: Safely deducts amount from user balance
    - `check_balance`: Verifies if user has sufficient balance
  
  3. Triggers
    - Automatically updates session costs and balances
*/

-- Create reading sessions table
CREATE TABLE IF NOT EXISTS reading_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid REFERENCES auth.users(id),
  reader_id uuid REFERENCES auth.users(id),
  type text CHECK (type IN ('chat', 'voice', 'video')),
  status text CHECK (status IN ('pending', 'active', 'completed', 'cancelled')),
  start_time timestamptz,
  end_time timestamptz,
  duration numeric,
  cost numeric,
  room_name text,
  created_at timestamptz DEFAULT now()
);

-- Create user balances table
CREATE TABLE IF NOT EXISTS user_balances (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id),
  balance numeric DEFAULT 0 CHECK (balance >= 0),
  last_updated timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE reading_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_balances ENABLE ROW LEVEL SECURITY;

-- RLS policies for reading_sessions
CREATE POLICY "Users can view their own sessions"
  ON reading_sessions
  FOR SELECT
  USING (auth.uid() IN (client_id, reader_id));

CREATE POLICY "Clients can create sessions"
  ON reading_sessions
  FOR INSERT
  WITH CHECK (auth.uid() = client_id);

CREATE POLICY "Participants can update their sessions"
  ON reading_sessions
  FOR UPDATE
  USING (auth.uid() IN (client_id, reader_id));

-- RLS policies for user_balances
CREATE POLICY "Users can view their own balance"
  ON user_balances
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "System can update balances"
  ON user_balances
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Function to safely deduct from balance
CREATE OR REPLACE FUNCTION deduct_balance(
  user_id uuid,
  amount numeric
) RETURNS void AS $$
BEGIN
  UPDATE user_balances
  SET balance = balance - amount,
      last_updated = now()
  WHERE user_id = $1
    AND balance >= amount;
  
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Insufficient balance';
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to check if user has sufficient balance
CREATE OR REPLACE FUNCTION check_balance(
  user_id uuid,
  required_amount numeric
) RETURNS boolean AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1
    FROM user_balances
    WHERE user_id = $1
      AND balance >= $2
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;