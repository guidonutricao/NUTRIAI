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

-- Update existing users (if any) to have profile records with default values
DO $$
DECLARE
    user_record RECORD;
BEGIN
    FOR user_record IN SELECT id, email FROM auth.users LOOP
        -- Update existing profiles to have default values for NULL fields
        UPDATE public.profiles 
        SET 
            weight = COALESCE(weight, 0),
            height = COALESCE(height, 0)
        WHERE id = user_record.id;
        
        -- Insert profile if doesn't exist
        INSERT INTO public.profiles (id, email, weight, height)
        VALUES (user_record.id, user_record.email, 0, 0)
        ON CONFLICT (id) DO NOTHING;
        
        -- Insert student if doesn't exist (assuming students table exists)
        INSERT INTO public.students (user_id, email, name)
        VALUES (user_record.id, user_record.email, user_record.email)
        ON CONFLICT (user_id) DO NOTHING;
    END LOOP;
END $$;