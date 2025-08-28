-- This migration sets the default value for the 'created_by' column
-- in the 'organizations' table to the ID of the authenticated user (auth.uid()).
-- This is a robust, server-side solution to ensure the creator is always
-- correctly associated with a new organization, resolving a persistent RLS issue.

ALTER TABLE public.organizations
  ALTER COLUMN created_by
  SET DEFAULT auth.uid();
