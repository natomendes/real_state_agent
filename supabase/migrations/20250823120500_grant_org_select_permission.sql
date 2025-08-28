-- This migration grants SELECT permission on the 'organizations' table to the
-- 'authenticated' role. This is necessary for users to read organization data
-- after it has been created or to list organizations they are a member of,
-- allowing the corresponding RLS SELECT policy to function correctly.

GRANT SELECT ON public.organizations TO authenticated;
