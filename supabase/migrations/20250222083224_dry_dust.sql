/*
  # Add reader profile tables

  1. New Tables
    - reader_stats
      - reader_id (uuid, references user_profiles)
      - rating (numeric)
      - reviews_count (integer)
      - total_readings (integer)
      - experience_years (integer)
    - reader_specialties
      - reader_id (uuid, references user_profiles)
      - specialty (text)
      - price_per_minute (numeric)
    - reader_skills
      - reader_id (uuid, references user_profiles)
      - skill (text)

  2. Security
    - Enable RLS on all tables
    - Add policies for reading and updating
*/

-- Reader Stats
CREATE TABLE IF NOT EXISTS reader_stats (
  reader_id uuid PRIMARY KEY REFERENCES user_profiles(id),
  rating numeric DEFAULT 5.0 CHECK (rating >= 1 AND rating <= 5),
  reviews_count integer DEFAULT 0,
  total_readings integer DEFAULT 0,
  experience_years integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Reader Specialties
CREATE TABLE IF NOT EXISTS reader_specialties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reader_id uuid REFERENCES user_profiles(id),
  specialty text NOT NULL,
  price_per_minute numeric DEFAULT 3.99,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Reader Skills
CREATE TABLE IF NOT EXISTS reader_skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reader_id uuid REFERENCES user_profiles(id),
  skill text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE reader_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE reader_specialties ENABLE ROW LEVEL SECURITY;
ALTER TABLE reader_skills ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Anyone can view reader stats"
  ON reader_stats
  FOR SELECT
  USING (true);

CREATE POLICY "Readers can update their own stats"
  ON reader_stats
  FOR UPDATE
  USING (auth.uid() = reader_id)
  WITH CHECK (auth.uid() = reader_id);

CREATE POLICY "Anyone can view reader specialties"
  ON reader_specialties
  FOR SELECT
  USING (true);

CREATE POLICY "Readers can manage their specialties"
  ON reader_specialties
  FOR ALL
  USING (auth.uid() = reader_id)
  WITH CHECK (auth.uid() = reader_id);

CREATE POLICY "Anyone can view reader skills"
  ON reader_skills
  FOR SELECT
  USING (true);

CREATE POLICY "Readers can manage their skills"
  ON reader_skills
  FOR ALL
  USING (auth.uid() = reader_id)
  WITH CHECK (auth.uid() = reader_id);

-- Function to initialize reader profile
CREATE OR REPLACE FUNCTION initialize_reader_profile()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.user_type = 'reader' THEN
    INSERT INTO reader_stats (reader_id)
    VALUES (NEW.id);
    
    INSERT INTO reader_specialties (reader_id, specialty)
    VALUES (NEW.id, 'General Readings');
    
    INSERT INTO reader_skills (reader_id, skill)
    VALUES 
      (NEW.id, 'Tarot'),
      (NEW.id, 'Intuitive Reading'),
      (NEW.id, 'Spiritual Guidance');
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for reader profile initialization
CREATE TRIGGER on_reader_profile_created
  AFTER INSERT ON user_profiles
  FOR EACH ROW
  EXECUTE FUNCTION initialize_reader_profile();