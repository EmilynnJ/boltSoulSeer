/*
  # Admin Role and Initial Setup

  1. New Tables
    - `admin_users` table to track admin privileges
  
  2. Security
    - Enable RLS on admin_users table
    - Add policies for admin access
    - Add function to check admin status
  
  3. Initial Data
    - Create initial admin user for emilynn992@gmail.com
*/

-- Create admin_users table if it doesn't exist
CREATE TABLE IF NOT EXISTS admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id),
  created_at timestamptz DEFAULT now(),
  created_by uuid REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Admin check function
CREATE OR REPLACE FUNCTION is_admin(user_id uuid)
RETURNS boolean AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM admin_users WHERE user_id = $1
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop existing policies if they exist
DO $$ 
BEGIN
  -- Drop admin_users policies
  IF EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' 
    AND tablename = 'admin_users' 
    AND policyname = 'Admins can do everything'
  ) THEN
    DROP POLICY "Admins can do everything" ON admin_users;
  END IF;

  -- Drop user_profiles policies
  IF EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' 
    AND tablename = 'user_profiles' 
    AND policyname = 'Admins can manage all profiles'
  ) THEN
    DROP POLICY "Admins can manage all profiles" ON user_profiles;
  END IF;

  -- Drop user_balances policies
  IF EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' 
    AND tablename = 'user_balances' 
    AND policyname = 'Admins can manage all balances'
  ) THEN
    DROP POLICY "Admins can manage all balances" ON user_balances;
  END IF;
END $$;

-- Create new policies
CREATE POLICY "Admins can do everything"
  ON admin_users
  FOR ALL
  USING (is_admin(auth.uid()));

CREATE POLICY "Admins can manage all profiles"
  ON user_profiles
  FOR ALL
  USING (is_admin(auth.uid()));

CREATE POLICY "Admins can manage all balances"
  ON user_balances
  FOR ALL
  USING (is_admin(auth.uid()));

-- Insert initial admin user if not exists
INSERT INTO admin_users (user_id, created_by)
SELECT id, id
FROM auth.users
WHERE email = 'emilynn992@gmail.com'
ON CONFLICT (user_id) DO NOTHING;

-- Grant necessary permissions to admin users
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;