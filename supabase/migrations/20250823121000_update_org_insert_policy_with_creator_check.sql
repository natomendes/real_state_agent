-- This migration updates the RLS policy for inserting new organizations.
-- The previous policy was too generic and failed due to foreign key checks
-- against the 'profiles' table, which is also protected by RLS.
-- This new policy is more specific, ensuring that a user can only create
-- an organization if they are also setting themselves as the 'created_by' user.

-- Drop the old, generic policy.
DROP POLICY "Authenticated users can create organizations" ON public.organizations;

-- Create the new, more specific policy.
CREATE POLICY "Users can create organizations for themselves"
ON public.organizations FOR INSERT
WITH CHECK (created_by = auth.uid());
