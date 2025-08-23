-- Create the members table.

CREATE TABLE public.members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    -- NOTE: ON DELETE CASCADE is a business logic decision. If an organization is
    -- deleted, its memberships are also deleted[cite: 49]. Review if this is the desired behavior.
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    -- NOTE: ON DELETE RESTRICT prevents a role from being deleted if it's still in use[cite: 47].
    role_id UUID NOT NULL REFERENCES public.roles(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    CONSTRAINT unique_member UNIQUE (organization_id, profile_id)
);

COMMENT ON TABLE public.members IS 'Links users (profiles) to organizations and assigns them a role for that specific organization.';

-- Original indexes for faster lookups
CREATE INDEX idx_members_organization_id ON public.members(organization_id);
CREATE INDEX idx_members_profile_id ON public.members(profile_id);
CREATE INDEX idx_members_role_id ON public.members(role_id);

-- ADDED: Composite index for common queries filtering by organization and role[cite: 35, 39].
CREATE INDEX idx_members_org_role ON public.members(organization_id, role_id);