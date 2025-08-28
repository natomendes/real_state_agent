-- This migration seeds the database with the foundational "Admin" role and its associated permissions.
-- This ensures that every new organization can have a default administrator with full privileges.

-- Step 1: Insert the "Admin" role into the `roles` table.
-- We use `INSERT ... ON CONFLICT DO NOTHING` to make this script idempotent.
-- If the "Admin" role already exists, this statement will do nothing.
INSERT INTO public.roles (name, description)
VALUES ('Admin', 'Provides full administrative access to an organization.')
ON CONFLICT (name) DO NOTHING;

-- Step 2: Insert the set of permissions that define "full access".
-- These permissions cover managing members and roles within an organization.
INSERT INTO public.permissions (name, description)
VALUES
  ('members:create', 'Can add new members to the organization.'),
  ('members:read', 'Can view all members of the organization.'),
  ('members:update', 'Can update the roles of existing members.'),
  ('members:delete', 'Can remove members from the organization.'),
  ('roles:create', 'Can create new roles within the organization.'),
  ('roles:read', 'Can view all roles within the organization.'),
  ('roles:update', 'Can update existing roles.'),
  ('roles:delete', 'Can delete roles from the organization.')
ON CONFLICT (name) DO NOTHING;

-- Step 3: Link the permissions to the "Admin" role in the `role_permissions` table.
-- This script fetches the IDs of the "Admin" role and the relevant permissions,
-- and then inserts the links, effectively granting the permissions to the role.
DO $$
DECLARE
  admin_role_id UUID;
  members_create_perm_id UUID;
  members_read_perm_id UUID;
  members_update_perm_id UUID;
  members_delete_perm_id UUID;
  roles_create_perm_id UUID;
  roles_read_perm_id UUID;
  roles_update_perm_id UUID;
  roles_delete_perm_id UUID;
BEGIN
  -- Get the ID of the "Admin" role
  SELECT id INTO admin_role_id FROM public.roles WHERE name = 'Admin';

  -- Get the IDs of the permissions
  SELECT id INTO members_create_perm_id FROM public.permissions WHERE name = 'members:create';
  SELECT id INTO members_read_perm_id FROM public.permissions WHERE name = 'members:read';
  SELECT id INTO members_update_perm_id FROM public.permissions WHERE name = 'members:update';
  SELECT id INTO members_delete_perm_id FROM public.permissions WHERE name = 'members:delete';
  SELECT id INTO roles_create_perm_id FROM public.permissions WHERE name = 'roles:create';
  SELECT id INTO roles_read_perm_id FROM public.permissions WHERE name = 'roles:read';
  SELECT id INTO roles_update_perm_id FROM public.permissions WHERE name = 'roles:update';
  SELECT id INTO roles_delete_perm_id FROM public.permissions WHERE name = 'roles:delete';

  -- Link the permissions to the role, avoiding duplicates
  INSERT INTO public.role_permissions (role_id, permission_id)
  VALUES
    (admin_role_id, members_create_perm_id),
    (admin_role_id, members_read_perm_id),
    (admin_role_id, members_update_perm_id),
    (admin_role_id, members_delete_perm_id),
    (admin_role_id, roles_create_perm_id),
    (admin_role_id, roles_read_perm_id),
    (admin_role_id, roles_update_perm_id),
    (admin_role_id, roles_delete_perm_id)
  ON CONFLICT (role_id, permission_id) DO NOTHING;
END $$;
