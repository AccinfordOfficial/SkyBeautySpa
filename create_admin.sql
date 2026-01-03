-- 1. Create an admin profile (You must first sign up this user via the Auth UI/API)
-- Replace 'USER_UUID_FROM_AUTH_TABLE' with the actual UUID from auth.users
-- INSERT INTO public.profiles (id, full_name, role)
-- VALUES ('USER_UUID_FROM_AUTH_TABLE', 'Admin User', 'admin')
-- ON CONFLICT (id) DO UPDATE SET role = 'admin';

-- Alternatively, if you just want to create a trigger to make the first user admin:
-- (This is a common dev pattern)

-- For now, run this to ensure the 'admin' role exists in your RLS policies (which are already set up to check 'role' column)

-- TO CREATE AN ADMIN ACCOUNT:
-- 1. Go to your app's Register page (/register) and sign up with:
--    Email: admin@skyfamilyspa.com
--    Password: adminpassword123
-- 2. Go to your Supabase Dashboard > SQL Editor
-- 3. Run the following query to upgrade that user to admin:

UPDATE public.profiles
SET role = 'admin'
WHERE id IN (
    SELECT id FROM auth.users WHERE email = 'admin@skyfamilyspa.com'
);
