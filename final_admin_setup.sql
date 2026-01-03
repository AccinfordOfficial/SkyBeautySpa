-- FINAL ADMIN SETUP SCRIPT
-- RUN THIS IN SUPABASE SQL EDITOR

-- 1. Ensure profiles table is complete
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    email TEXT,
    full_name TEXT,
    phone TEXT,
    avatar_url TEXT,
    role TEXT DEFAULT 'customer',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Add email column if it somehow missed being added
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='profiles' AND column_name='email') THEN
        ALTER TABLE public.profiles ADD COLUMN email TEXT;
    END IF;
END $$;

-- 2. Create the auto-profile trigger function
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    new.id, 
    new.email, 
    COALESCE(new.raw_user_meta_data->>'full_name', ''),
    COALESCE(new.raw_user_meta_data->>'role', 'customer')
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    full_name = EXCLUDED.full_name;
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3. Set up the trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 4. Create the Admin Promotion RPC Function
-- This allows a user to safely upgrade themselves if they have the secret code
DROP FUNCTION IF EXISTS public.promote_me_to_admin(TEXT);
CREATE OR REPLACE FUNCTION public.promote_me_to_admin(secret_code TEXT)
RETURNS void AS $$
DECLARE
    user_email TEXT;
BEGIN
    -- Security check: ONLY the code SKYSPA2025 is allowed
    IF secret_code = 'SKYSPA2025' THEN
        -- Get email from auth.users since it might not be in profile yet
        SELECT email INTO user_email FROM auth.users WHERE id = auth.uid();
        
        -- Use INSERT ON CONFLICT to ensure profile existence and update role
        INSERT INTO public.profiles (id, email, role)
        VALUES (auth.uid(), user_email, 'admin')
        ON CONFLICT (id) DO UPDATE SET 
            role = 'admin', 
            email = EXCLUDED.email;
    ELSE
        RAISE EXCEPTION 'Invalid authorization code';
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 5. Robust RLS Policies
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Select policies
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON public.profiles;
CREATE POLICY "Public profiles are viewable by everyone" 
ON public.profiles FOR SELECT 
USING (true);

-- Update policies
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile" 
ON public.profiles FOR UPDATE 
USING (auth.uid() = id);

-- 6. Ensure ALL existing users have profiles (Backfill)
INSERT INTO public.profiles (id, email, full_name, role)
SELECT 
    id, 
    email, 
    COALESCE(raw_user_meta_data->>'full_name', ''),
    COALESCE(raw_user_meta_data->>'role', 'customer')
FROM auth.users
ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    full_name = CASE WHEN profiles.full_name = '' OR profiles.full_name IS NULL THEN EXCLUDED.full_name ELSE profiles.full_name END;

-- 7. Hardcode support for master admin
UPDATE public.profiles
SET role = 'admin'
WHERE email IN ('admin@skyfamilyspa.com', 'becozr@gmail.com');
