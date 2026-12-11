-- 002_lock_profile_role.sql
-- Prevent non-admin users from modifying the 'role' column on profiles
-- Run this in Supabase SQL Editor AFTER 001_init.sql

-- 1. Create a BEFORE UPDATE trigger function to prevent role changes by non-admins
CREATE OR REPLACE FUNCTION public.prevent_role_escalation()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    -- If role is being changed
    IF OLD.role IS DISTINCT FROM NEW.role THEN
        -- Allow only if the current user is an admin
        IF NOT public.is_admin() THEN
            RAISE EXCEPTION 'Insufficient privilege: only admins can change user roles';
        END IF;
    END IF;
    RETURN NEW;
END;
$$;

-- 2. Attach the trigger to the profiles table
DROP TRIGGER IF EXISTS prevent_role_escalation ON public.profiles;
CREATE TRIGGER prevent_role_escalation
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.prevent_role_escalation();

-- 3. Also tighten the UPDATE policy to explicitly exclude role column for non-admins
-- Drop the existing UPDATE policy
DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;

-- Recreate with explicit column restriction for non-admins
-- Regular users can update full_name and email, but NOT role
CREATE POLICY "profiles_update_own" ON public.profiles
    FOR UPDATE
    USING (auth.uid() = id)
    WITH CHECK (
        auth.uid() = id
        AND (
            -- Regular users: role must not change
            (NOT public.is_admin() AND OLD.role = NEW.role)
            -- Admins: can change anything
            OR public.is_admin()
        )
    );