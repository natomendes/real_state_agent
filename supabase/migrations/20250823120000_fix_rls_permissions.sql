-- This migration corrects the table-level permissions for the 'authenticated' role
-- to align with the principle of least privilege, resolving an RLS violation
-- during organization creation.

-- Step 1: Revoke the overly permissive grants from the previous attempt.
-- This removes the blanket 'ALL' permissions that created a security risk.
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM authenticated;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA public FROM authenticated;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM authenticated;

-- Step 2: Grant back only the specific, necessary permissions.

-- Grant usage on the schema.
GRANT USAGE ON SCHEMA public TO authenticated;

-- Grant SELECT on shared, read-only resources.
GRANT SELECT ON public.roles TO authenticated;
GRANT SELECT ON public.permissions TO authenticated;
GRANT SELECT ON public.role_permissions TO authenticated;

-- Grant necessary permissions for the 'members' table.
GRANT SELECT, INSERT, UPDATE, DELETE ON public.members TO authenticated;

-- Grant INSERT on the 'organizations' table. This is the primary fix that allows
-- authenticated users to create an organization, letting the RLS policy be evaluated.
GRANT INSERT ON public.organizations TO authenticated;
