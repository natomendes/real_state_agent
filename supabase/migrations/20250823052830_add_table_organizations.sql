-- Create the organizations table for multi-tenancy.

CREATE TABLE public.organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    -- CHANGED: Added UNIQUE constraint to prevent duplicate organization names[cite: 56].
    -- CHANGED: Added CHECK constraint to validate name length[cite: 54, 60].
    name TEXT NOT NULL UNIQUE CHECK (length(name) > 0 AND length(name) <= 100),
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

COMMENT ON TABLE public.organizations IS 'Represents a tenant in the system.';
-- ADDED: Column-level comments for better metadata.
COMMENT ON COLUMN public.organizations.name IS 'The unique display name of the organization.';