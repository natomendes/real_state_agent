-- Drop the existing SELECT policy on organizations.
-- It's too restrictive as it only checks for membership.
DROP POLICY IF EXISTS "Users can see their own organizations" ON public.organizations;

-- Create a new, more comprehensive SELECT policy.
-- This policy allows a user to view an organization if either:
-- 1. They are a member of the organization (via the `get_my_organization_ids` function).
-- 2. OR they are the original creator of the organization.
-- This is crucial for the onboarding flow, where the user needs to read the organization
-- record immediately after creating it, but before their membership has been formally created.
CREATE POLICY "Users can see their own organizations"
ON public.organizations FOR SELECT
TO authenticated
USING (
  (id IN (SELECT public.get_my_organization_ids())) OR
  (created_by = auth.uid())
);
