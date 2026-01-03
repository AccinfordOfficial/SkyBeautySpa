-- FIX: Missing 'email' column in profiles table
-- Run this ENTIRE script in Supabase SQL Editor

-- 1. critical: Add email column to profiles if it's missing (this was causing the error)
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS email TEXT;

-- 2. Enable RLS on profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- 3. Allow users to view their own profile
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
CREATE POLICY "Users can view own profile" 
ON profiles FOR SELECT 
USING (auth.uid() = id);

-- 4. Allow admins to view all profiles (needed for dashboard)
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;
CREATE POLICY "Admins can view all profiles" 
ON profiles FOR SELECT 
USING (
  (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
);

-- 5. Allow users to UPDATE their own profile
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
CREATE POLICY "Users can update own profile" 
ON profiles FOR UPDATE 
USING (auth.uid() = id);

-- 6. Force update the specific user 'becozr@gmail.com' to admin
-- We perform a clever update that works even if the profile doesn't exist yet
INSERT INTO profiles (id, role, full_name, email)
SELECT 
  id, 
  'admin', 
  COALESCE(raw_user_meta_data->>'full_name', 'Admin User'), 
  email 
FROM auth.users 
WHERE email = 'becozr@gmail.com'
ON CONFLICT (id) DO UPDATE SET 
  role = 'admin',
  email = EXCLUDED.email; -- Also ensure email is saved

-- 7. (Optional) Backfill emails for other profiles if needed/possible
-- UPDATE profiles p
-- SET email = u.email
-- FROM auth.users u
-- WHERE p.id = u.id AND p.email IS NULL;
