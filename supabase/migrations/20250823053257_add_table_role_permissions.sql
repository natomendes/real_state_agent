-- Create the role_permissions join table.
-- This many-to-many table links roles to their permissions.

CREATE TABLE public.role_permissions (
    role_id UUID NOT NULL REFERENCES public.roles(id) ON DELETE CASCADE,
    permission_id UUID NOT NULL REFERENCES public.permissions(id) ON DELETE CASCADE,
    PRIMARY KEY (role_id, permission_id) -- Composite key prevents duplicate entries
);

COMMENT ON TABLE public.role_permissions IS 'Assigns permissions to roles.';