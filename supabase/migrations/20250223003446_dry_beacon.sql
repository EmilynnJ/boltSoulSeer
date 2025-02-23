/*
  # Enable User Account Editing

  1. Changes
    - Add policies to allow users to edit their own profiles
    - Add policies to allow admins to edit all profiles
    - Add functions for profile management
    - Add triggers for profile updates

  2. Security
    - Enable RLS on all tables
    - Add row-level security policies
    - Add security definer functions
*/

-- Update user_profiles policies
CREATE POLICY "Users can update their own profile"
  ON user_profiles
  FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Add function to update user profile
CREATE OR REPLACE FUNCTION update_user_profile(
  user_id uuid,
  new_display_name text DEFAULT NULL,
  new_bio text DEFAULT NULL,
  new_avatar_url text DEFAULT NULL
) RETURNS user_profiles AS $$
DECLARE
  updated_profile user_profiles;
BEGIN
  -- Check if user exists and has permission
  IF NOT (auth.uid() = user_id OR is_admin(auth.uid())) THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;

  UPDATE user_profiles
  SET
    display_name = COALESCE(new_display_name, display_name),
    bio = COALESCE(new_bio, bio),
    avatar_url = COALESCE(new_avatar_url, avatar_url),
    updated_at = now()
  WHERE id = user_id
  RETURNING * INTO updated_profile;

  RETURN updated_profile;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Add function to update user type
CREATE OR REPLACE FUNCTION update_user_type(
  target_user_id uuid,
  new_user_type text
) RETURNS user_profiles AS $$
DECLARE
  updated_profile user_profiles;
BEGIN
  -- Only admins can change user type
  IF NOT is_admin(auth.uid()) THEN
    RAISE EXCEPTION 'Only admins can change user type';
  END IF;

  -- Validate user type
  IF new_user_type NOT IN ('client', 'reader') THEN
    RAISE EXCEPTION 'Invalid user type';
  END IF;

  UPDATE user_profiles
  SET
    user_type = new_user_type,
    updated_at = now()
  WHERE id = target_user_id
  RETURNING * INTO updated_profile;

  RETURN updated_profile;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Add function to update email preferences
CREATE OR REPLACE FUNCTION update_email_preferences(
  user_id uuid,
  marketing boolean DEFAULT NULL,
  notifications boolean DEFAULT NULL
) RETURNS void AS $$
BEGIN
  -- Check if user exists and has permission
  IF NOT (auth.uid() = user_id OR is_admin(auth.uid())) THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;

  UPDATE user_profiles
  SET
    email_marketing = COALESCE(marketing, email_marketing),
    email_notifications = COALESCE(notifications, email_notifications),
    updated_at = now()
  WHERE id = user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Add trigger for profile updates
CREATE OR REPLACE FUNCTION log_profile_updates()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profile_update_logs (
    user_id,
    changed_by,
    old_data,
    new_data
  ) VALUES (
    NEW.id,
    auth.uid(),
    row_to_json(OLD),
    row_to_json(NEW)
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER profile_update_logger
  AFTER UPDATE ON user_profiles
  FOR EACH ROW
  EXECUTE FUNCTION log_profile_updates();

-- Create profile update logs table
CREATE TABLE IF NOT EXISTS profile_update_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id),
  changed_by uuid REFERENCES auth.users(id),
  old_data jsonb,
  new_data jsonb,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS on logs table
ALTER TABLE profile_update_logs ENABLE ROW LEVEL SECURITY;

-- Add policies for logs
CREATE POLICY "Users can view their own logs"
  ON profile_update_logs
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all logs"
  ON profile_update_logs
  FOR SELECT
  USING (is_admin(auth.uid()));