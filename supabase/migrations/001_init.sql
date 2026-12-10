-- 001_init.sql
-- KLIX Cloud VPS Reseller Platform - Initial Schema
-- PostgreSQL 15+ / Supabase compatible

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. profiles table (linked to auth.users)
CREATE TABLE public.profiles (
    id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email text UNIQUE NOT NULL,
    full_name text,
    role text NOT NULL DEFAULT 'client' CHECK (role IN ('client', 'admin')),
    created_at timestamptz NOT NULL DEFAULT now()
);

-- Trigger to auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, role)
    VALUES (new.id, new.email, COALESCE(new.raw_user_meta_data->>'full_name', ''), 'client')
    ON CONFLICT (id) DO NOTHING;
    RETURN new;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. plans table (VPS tiers)
CREATE TABLE public.plans (
    id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    name text NOT NULL,
    ovh_plan_code text NOT NULL UNIQUE,
    vcpu int NOT NULL CHECK (vcpu > 0),
    ram_gb int NOT NULL CHECK (ram_gb > 0),
    storage_gb int NOT NULL CHECK (storage_gb > 0),
    bandwidth text NOT NULL,
    price_egp numeric(10,2) NOT NULL CHECK (price_egp >= 0),
    is_active boolean NOT NULL DEFAULT true,
    created_at timestamptz NOT NULL DEFAULT now()
);

-- Seed 4 tiers matching OVH 2025 models (EU region, production)
INSERT INTO public.plans (name, ovh_plan_code, vcpu, ram_gb, storage_gb, bandwidth, price_egp, is_active) VALUES
    ('VPS-1', 'vps-2025-model1', 4, 8, 75, '400 Mbps Unmetered', 499.00, true),
    ('VPS-2', 'vps-2025-model2', 6, 12, 100, '1 Gbps Unmetered', 850.00, true),
    ('VPS-3', 'vps-2025-model3', 8, 24, 200, '1.5 Gbps Unmetered', 1199.00, true),
    ('VPS-4', 'vps-2025-model4', 12, 48, 300, '2 Gbps Unmetered', 2100.00, true);

-- 3. orders table
CREATE TYPE public.order_status AS ENUM ('pending_approval', 'provisioning', 'active', 'rejected');
CREATE TYPE public.payment_method AS ENUM ('instapay', 'vodafone_cash');

CREATE TABLE public.orders (
    id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    plan_id uuid NOT NULL REFERENCES public.plans(id) ON DELETE RESTRICT,
    os_template text NOT NULL,
    hostname text NOT NULL,
    payment_method public.payment_method NOT NULL,
    receipt_url text,
    status public.order_status NOT NULL DEFAULT 'pending_approval',
    admin_note text,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_orders_user_id ON public.orders(user_id);
CREATE INDEX idx_orders_status ON public.orders(status);

-- 4. servers table
CREATE TABLE public.servers (
    id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    order_id uuid NOT NULL UNIQUE REFERENCES public.orders(id) ON DELETE CASCADE,
    plan_id uuid NOT NULL REFERENCES public.plans(id) ON DELETE RESTRICT,
    ovh_service_name text NOT NULL UNIQUE,
    ipv4 text,
    os_name text NOT NULL,
    status text NOT NULL DEFAULT 'installing',
    expires_at timestamptz NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_servers_user_id ON public.servers(user_id);
CREATE INDEX idx_servers_ovh_service_name ON public.servers(ovh_service_name);

-- 5. Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.servers ENABLE ROW LEVEL SECURITY;

-- Helper to avoid RLS recursion when checking admin role
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

-- Profiles: users can read/update their own; admins can read all
CREATE POLICY "profiles_select_own" ON public.profiles
    FOR SELECT USING (auth.uid() = id OR public.is_admin());
CREATE POLICY "profiles_update_own" ON public.profiles
    FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- Plans: everyone can read active plans
CREATE POLICY "plans_select_active" ON public.plans
    FOR SELECT USING (is_active = true);

-- Orders: clients can insert and read their own; admins can read/update all
CREATE POLICY "orders_select_own" ON public.orders
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "orders_insert_own" ON public.orders
    FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "orders_update_admin" ON public.orders
    FOR UPDATE USING (public.is_admin());

-- Servers: clients can read their own; admins can read all; service role inserts via admin client
CREATE POLICY "servers_select_own" ON public.servers
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

-- 6. Storage bucket for receipts (private)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('receipts', 'receipts', false, 5242880, ARRAY['image/jpeg','image/png','image/webp'])
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "receipts_upload_own" ON storage.objects;
CREATE POLICY "receipts_upload_own" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'receipts'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

DROP POLICY IF EXISTS "receipts_select_own" ON storage.objects;
CREATE POLICY "receipts_select_own" ON storage.objects
  FOR SELECT TO authenticated
  USING (
    bucket_id = 'receipts'
    AND (
      (storage.foldername(name))[1] = auth.uid()::text
      OR public.is_admin()
    )
  );

-- 7. Updated_at trigger for orders
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS orders_updated_at ON public.orders;
CREATE TRIGGER orders_updated_at
    BEFORE UPDATE ON public.orders
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
