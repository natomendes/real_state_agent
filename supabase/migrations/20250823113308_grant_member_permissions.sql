-- This migration grants the necessary table-level permissions for the 'members' table
-- to the 'authenticated' role. After a previous migration revoked all default
-- privileges, these grants are required for authenticated users to interact with
-- the table, allowing the Row Level Security (RLS) policies to be evaluated correctly.

-- Grant SELECT permission to allow users to read membership information,
-- which is essential for the application's onboarding and authorization checks.
GRANT SELECT ON public.members TO authenticated;

-- Grant INSERT permission to allow users to be added to organizations.
GRANT INSERT ON public.members TO authenticated;

-- Grant UPDATE permission to allow membership details (like roles) to be changed.
GRANT UPDATE ON public.members TO authenticated;

-- Grant DELETE permission to allow users to be removed from organizations.
GRANT DELETE ON public.members TO authenticated;
