-- Create the profiles table to extend Supabase auth.users.

CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    avatar_url TEXT,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

COMMENT ON TABLE public.profiles IS 'Stores public profile data for each user, extending auth.users.';

-- ADDED: Index on updated_at for performance on ordering operations[cite: 35, 40].
CREATE INDEX idx_profiles_updated_at ON public.profiles(updated_at DESC);