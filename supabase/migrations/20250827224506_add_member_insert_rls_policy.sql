-- This migration introduces a security helper function and an RLS policy
-- to govern who can add new members to an organization.

-- Step 1: Create the `has_permission` helper function.
-- This function checks if the currently authenticated user has a specific
-- permission within a given organization. It's a reusable and clean way
-- to handle RBAC checks within RLS policies.
CREATE OR REPLACE FUNCTION public.has_permission(org_id UUID, permission_name TEXT)
RETURNS BOOLEAN AS $$
DECLARE
  has_perm BOOLEAN;
BEGIN
  SELECT EXISTS (
    SELECT 1
    FROM public.members m
    JOIN public.role_permissions rp ON m.role_id = rp.role_id
    JOIN public.permissions p ON rp.permission_id = p.id
    WHERE m.profile_id = auth.uid()
      AND m.organization_id = org_id
      AND p.name = permission_name
  ) INTO has_perm;
  
  RETURN has_perm;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Step 2: Create the RLS policy for inserting members.
-- This policy allows a user to insert a new member into an organization if either:
-- 1. They are the original creator (owner) of the organization.
-- 2. OR they have the 'members:create' permission for that organization,
--    as determined by our new helper function.
CREATE POLICY "Users can insert members if owner or has permission"
ON public.members FOR INSERT
WITH CHECK (
  (SELECT created_by FROM public.organizations WHERE id = organization_id) = auth.uid() OR
  public.has_permission(organization_id, 'members:create')
);
