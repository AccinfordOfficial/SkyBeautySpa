-- 1. Function to safely promote the current user to admin using the secret code
-- This bypasses RLS restrictions because it is SECURITY DEFINER
CREATE OR REPLACE FUNCTION promote_me_to_admin(secret_code TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  current_user_id UUID;
BEGIN
  current_user_id := auth.uid();
  
  -- Check if user is logged in
  IF current_user_id IS NULL THEN
    RAISE EXCEPTION 'Not logged in';
  END IF;

  -- Verify the secret code
  IF secret_code != 'SKYSPA2025' THEN
    RAISE EXCEPTION 'Invalid authorization code';
  END IF;

  -- Perform the update
  UPDATE public.profiles
  SET role = 'admin'
  WHERE id = current_user_id;

  -- If profile doesn't exist (edge case), create it
  IF NOT FOUND THEN
     INSERT INTO public.profiles (id, role, full_name, email)
     VALUES (
       current_user_id, 
       'admin', 
       (SELECT raw_user_meta_data->>'full_name' FROM auth.users WHERE id = current_user_id),
       (SELECT email FROM auth.users WHERE id = current_user_id)
     );
  END IF;

  RETURN jsonb_build_object('success', true);
END;
$$;

-- 2. Manually fix the specific user 'becozr@gmail.com' if they are stuck
-- We find the user in auth.users (if possible) and update their profile
DO $$
DECLARE
  target_user_id UUID;
BEGIN
  SELECT id INTO target_user_id FROM auth.users WHERE email = 'becozr@gmail.com';
  
  IF target_user_id IS NOT NULL THEN
    -- Update existing profile
    UPDATE public.profiles SET role = 'admin' WHERE id = target_user_id;
    
    -- Ensure profile exists if missing
    IF NOT FOUND THEN
       INSERT INTO public.profiles (id, role, email) VALUES (target_user_id, 'admin', 'becozr@gmail.com');
    END IF;
  END IF;
END $$;
