-- Create students table if it doesn't exist
CREATE TABLE IF NOT EXISTS students (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    name TEXT,
    email TEXT NOT NULL,
    phone TEXT,
    age INTEGER,
    status TEXT DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add unique constraint to user_id if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint 
        WHERE conname = 'students_user_id_key'
    ) THEN
        ALTER TABLE students ADD CONSTRAINT students_user_id_key UNIQUE (user_id);
    END IF;
END $$;

-- Enable RLS on students table
ALTER TABLE students ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist and recreate them
DROP POLICY IF EXISTS "Users can view own student record" ON students;
DROP POLICY IF EXISTS "Users can update own student record" ON students;
DROP POLICY IF EXISTS "Users can insert own student record" ON students;

-- Create RLS policies for students
CREATE POLICY "Users can view own student record" ON students FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own student record" ON students FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own student record" ON students FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Modify profiles table to make fields optional for initial creation
ALTER TABLE profiles ALTER COLUMN weight DROP NOT NULL;
ALTER TABLE profiles ALTER COLUMN height DROP NOT NULL;
ALTER TABLE profiles ALTER COLUMN activity_level DROP NOT NULL;
ALTER TABLE profiles ALTER COLUMN goal DROP NOT NULL;

-- Add default values for optional fields
ALTER TABLE profiles ALTER COLUMN weight SET DEFAULT 0;
ALTER TABLE profiles ALTER COLUMN height SET DEFAULT 0;

-- Create function to handle new user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  -- Insert into profiles table with basic info (only if doesn't exist)
  INSERT INTO public.profiles (id, email, weight, height, activity_level, goal)
  VALUES (
    NEW.id,
    NEW.email,
    0, -- Default weight, will be updated in anamnese
    0, -- Default height, will be updated in anamnese
    NULL, -- Will be set in anamnese
    NULL  -- Will be set in anamnese
  )
  ON CONFLICT (id) DO NOTHING;
  
  -- Insert into students table with basic info (only if doesn't exist)
  INSERT INTO public.students (user_id, email, name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', NEW.email) -- Use name from metadata or email
  )
  ON CONFLICT (user_id) DO NOTHING;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Create trigger to automatically create profile and student records
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS update_students_updated_at ON students;

-- Create trigger for students table updated_at
CREATE TRIGGER update_students_updated_at BEFORE UPDATE ON students
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create indexes for students table (only if they don't exist)
CREATE INDEX IF NOT EXISTS idx_students_user_id ON students(user_id);
CREATE INDEX IF NOT EXISTS idx_students_email ON students(email);
CREATE INDEX IF NOT EXISTS idx_students_status ON students(status);

-- Update existing users (if any) to have profile and student records
DO $$
DECLARE
    user_record RECORD;
BEGIN
    FOR user_record IN SELECT id, email FROM auth.users LOOP
        -- Insert profile if doesn't exist
        INSERT INTO public.profiles (id, email, weight, height)
        VALUES (user_record.id, user_record.email, 0, 0)
        ON CONFLICT (id) DO NOTHING;
        
        -- Insert student if doesn't exist
        INSERT INTO public.students (user_id, email, name)
        VALUES (user_record.id, user_record.email, user_record.email)
        ON CONFLICT DO NOTHING;
    END LOOP;
END $$;