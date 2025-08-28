-- This migration adds a new Row Level Security (RLS) policy to the 'members' table.
-- This policy allows users to select their own membership record, which is essential
-- for the application to check if a user belongs to any organization upon login.
-- It resolves a circular dependency where the previous policy required organization
-- access to check for membership, but checking membership was a prerequisite for
-- determining organization access.
DROP POLICY "Users can see their own membership" ON public.members;

CREATE POLICY "Users can see their own membership"
ON public.members FOR SELECT
USING (profile_id = auth.uid());
