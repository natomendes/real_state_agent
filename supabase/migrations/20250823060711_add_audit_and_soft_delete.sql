-- Migration to add soft delete and audit trail columns to key tables.
-- Implements recommendations from the Database Improvements report.

-- PART 1: ADD SOFT DELETE COLUMNS [cite: 74, 75]
-- Add 'deleted_at' to enable soft deletion of organizations and roles.
ALTER TABLE public.organizations ADD COLUMN deleted_at TIMESTAMPTZ;
ALTER TABLE public.roles ADD COLUMN deleted_at TIMESTAMPTZ;

-- PART 2: CREATE A TRIGGER FUNCTION FOR 'updated_at'
-- This function will be used to automatically update the 'updated_at' column
-- on any table it's attached to.
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- PART 3: ADD AUDIT TRAIL COLUMNS [cite: 68, 69]
-- Add 'updated_at', 'created_by', and 'updated_by' to critical tables.
-- We add 'updated_at' where it doesn't exist and attach the trigger.

-- Organizations
ALTER TABLE public.organizations ADD COLUMN updated_at TIMESTAMPTZ DEFAULT NOW();
ALTER TABLE public.organizations ADD COLUMN created_by UUID REFERENCES public.profiles(id);
ALTER TABLE public.organizations ADD COLUMN updated_by UUID REFERENCES public.profiles(id);
CREATE TRIGGER on_organizations_update
    BEFORE UPDATE ON public.organizations
    FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

-- Roles
ALTER TABLE public.roles ADD COLUMN updated_at TIMESTAMPTZ DEFAULT NOW();
ALTER TABLE public.roles ADD COLUMN created_by UUID REFERENCES public.profiles(id);
ALTER TABLE public.roles ADD COLUMN updated_by UUID REFERENCES public.profiles(id);
CREATE TRIGGER on_roles_update
    BEFORE UPDATE ON public.roles
    FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
    
-- Members
ALTER TABLE public.members ADD COLUMN updated_at TIMESTAMPTZ DEFAULT NOW();
ALTER TABLE public.members ADD COLUMN created_by UUID REFERENCES public.profiles(id);
ALTER TABLE public.members ADD COLUMN updated_by UUID REFERENCES public.profiles(id);
CREATE TRIGGER on_members_update
    BEFORE UPDATE ON public.members
    FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();