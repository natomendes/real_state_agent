-- Drop the old, incorrect policy that only allowed the service_role to create organizations.
DROP POLICY IF EXISTS "Service role can create organizations" ON public.organizations;

-- Create a new policy that allows any authenticated user to create an organization for themselves.
-- The CHECK condition ensures that the `created_by` field of the new organization
-- MUST match the ID of the user who is currently performing the insert operation.
-- This is the secure and correct way to handle this permission.
CREATE POLICY "Users can create their own organization"
ON public.organizations FOR INSERT
TO authenticated
WITH CHECK (created_by = auth.uid());
