-- Migration to implement critical security measures as per the report.
-- This includes revoking default privileges and enabling Row Level Security (RLS).

-- PART 1: REVOKE OVERLY PERMISSIVE PRIVILEGES
-- Following the principle of least privilege, remove blanket ALL permissions
-- for 'anon' and 'authenticated' roles.
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon, authenticated;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA public FROM anon, authenticated;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM anon, authenticated;

-- Now, grant back only the specific permissions needed.
-- Authenticated users should be able to read shared resources like roles and permissions.
GRANT SELECT ON public.roles TO authenticated;
GRANT SELECT ON public.permissions TO authenticated;
GRANT SELECT ON public.role_permissions TO authenticated;
-- Grant usage on the schema.
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT USAGE ON SCHEMA public TO anon;


-- PART 2: CREATE HELPER FUNCTIONS FOR RLS
-- CHANGED: Functions are created in the 'public' schema, not the protected 'auth' schema.
-- This function gets the currently authenticated user's ID.
CREATE OR REPLACE FUNCTION public.get_user_id()
RETURNS UUID AS $$
BEGIN
  RETURN auth.uid();
END;
$$ LANGUAGE plpgsql STABLE;

-- This function gets all organization IDs a user is a member of.
CREATE OR REPLACE FUNCTION public.get_my_organization_ids()
RETURNS SETOF UUID AS $$
BEGIN
  RETURN QUERY
    SELECT organization_id FROM public.members WHERE profile_id = public.get_user_id();
END;
$$ LANGUAGE plpgsql STABLE;


-- PART 3: ENABLE ROW LEVEL SECURITY (RLS) ON ALL TABLES
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.role_permissions ENABLE ROW LEVEL SECURITY;


-- PART 4: CREATE RLS POLICIES
-- NOTE: Policies now call the helper functions from the 'public' schema.

-- Policy for Organizations: Users can only see organizations they are a member of.
CREATE POLICY "Users can see their own organizations"
ON public.organizations FOR SELECT
USING (id IN (SELECT get_my_organization_ids()));

-- Policy for Members: Users can see all members belonging to their own organizations.
CREATE POLICY "Users can see members from their own organizations"
ON public.members FOR SELECT
USING (organization_id IN (SELECT get_my_organization_ids()));

-- Policy for Profiles: Users can see profiles of other users in their own organizations.
-- And users can always see their own profile.
CREATE POLICY "Users can see profiles of members in their orgs or their own"
ON public.profiles FOR SELECT
USING (
    id = public.get_user_id() OR
    id IN (
        SELECT profile_id FROM public.members WHERE organization_id IN (SELECT get_my_organization_ids())
    )
);

-- Policy for Roles, Permissions, role_permissions:
-- These are treated as shared, system-wide definitions. Any authenticated user can read them.
-- The RLS policy for 'roles' will also filter out soft-deleted roles.
CREATE POLICY "Authenticated users can read all non-deleted roles"
ON public.roles FOR SELECT
USING (auth.role() = 'authenticated' AND deleted_at IS NULL);

CREATE POLICY "Authenticated users can read all permissions"
ON public.permissions FOR SELECT
USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can read all role-permission links"
ON public.role_permissions FOR SELECT
USING (auth.role() = 'authenticated');