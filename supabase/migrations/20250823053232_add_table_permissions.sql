-- Create the permissions table.
-- Defines every granular action possible in the system.

CREATE TABLE public.permissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    -- CHANGED: Added CHECK constraint for name format validation[cite: 55, 61].
    -- The regex ensures permissions follow a 'resource:action' pattern.
    name TEXT UNIQUE NOT NULL CHECK (name ~ '^[a-z_]+:[a-z_]+$'),
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

COMMENT ON TABLE public.permissions IS 'Defines granular actions that can be assigned to roles.';
-- ADDED: Column-level comment with an example as recommended[cite: 77, 79].
COMMENT ON COLUMN public.permissions.name IS 'Permission identifier in format "resource:action" (e.g., "campaigns:create").';