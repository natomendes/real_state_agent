-- This migration reverts the organization creation process to rely on an
-- explicit 'created_by' value passed from the secure server action,
-- and it establishes a new RLS policy that permits this action.

-- Step 1: Remove the DEFAULT from the created_by column.
-- The application server is now responsible for providing this value.
ALTER TABLE public.organizations
  ALTER COLUMN created_by DROP DEFAULT;

-- Step 2: Drop the previous RLS policy that relied on auth.uid().
DROP POLICY "Users can create organizations for themselves" ON public.organizations;

-- Step 3: Create a new policy that allows the service_role to insert.
-- Our server client uses the service_role key, and our server action has
-- already verified the user's identity, so we can trust the 'created_by'
-- value it provides.
CREATE POLICY "Service role can create organizations"
ON public.organizations FOR INSERT
TO service_role
WITH CHECK (true);
