-- Modify profiles table to make fields optional for initial creation
DO $$ 
BEGIN
    -- Make weight optional
    IF EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'profiles' AND column_name = 'weight' AND is_nullable = 'NO'
    ) THEN
        ALTER TABLE profiles ALTER COLUMN weight DROP NOT NULL;
        ALTER TABLE profiles ALTER COLUMN weight SET DEFAULT 0;
    END IF;
    
    -- Make height optional
    IF EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'profiles' AND column_name = 'height' AND is_nullable = 'NO'
    ) THEN
        ALTER TABLE profiles ALTER COLUMN height DROP NOT NULL;
        ALTER TABLE profiles ALTER COLUMN height SET DEFAULT 0;
    END IF;
    
    -- Make activity_level optional
    IF EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'profiles' AND column_name = 'activity_level' AND is_nullable = 'NO'
    ) THEN
        ALTER TABLE profiles ALTER COLUMN activity_level DROP NOT NULL;
    END IF;
    
    -- Make goal optional
    IF EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'profiles' AND column_name = 'goal' AND is_nullable = 'NO'
    ) THEN
        ALTER TABLE profiles ALTER COLUMN goal DROP NOT NULL;
    END IF;
END $$;

-- Create function to handle new user signup (profiles only)
CREATE OR REPLACE FUNCTION handle_new_user_profile()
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
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP TRIGGER IF EXISTS on_auth_user_created_profile ON auth.users;

-- Create trigger to automatically create profile records
CREATE TRIGGER on_auth_user_created_profile
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user_profile();

-- Update existing users to have profile records with default values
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
    END LOOP;
END $$;