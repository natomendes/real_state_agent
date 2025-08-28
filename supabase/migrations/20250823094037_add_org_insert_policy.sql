-- This migration adds a Row Level Security (RLS) policy to the 'organizations' table.
-- The policy allows any authenticated user to insert a new organization.
-- This is a critical step for the user onboarding process, as it enables new users
-- to create their first organization after signing up.
DROP POLICY "Authenticated users can create organizations" ON public.organizations;

CREATE POLICY "Authenticated users can create organizations"
ON public.organizations FOR INSERT
WITH CHECK (auth.role() = 'authenticated');
