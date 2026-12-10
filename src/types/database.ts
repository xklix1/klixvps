/**
 * Database types generated from supabase/migrations/001_init.sql
 * Run 'npx supabase gen types typescript --local > src/types/database.ts' after applying migrations
 * This file is the source of truth for type-safe database access
 */

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  role: 'client' | 'admin';
  created_at: string;
}

export interface Plan {
  id: string;
  name: string;
  ovh_plan_code: string;
  vcpu: number;
  ram_gb: number;
  storage_gb: number;
  bandwidth: string;
  price_egp: number;
  is_active: boolean;
  created_at: string;
}

export type OrderStatus = 'pending_approval' | 'provisioning' | 'active' | 'rejected';
export type PaymentMethod = 'instapay' | 'vodafone_cash';

export interface Order {
  id: string;
  user_id: string;
  plan_id: string;
  os_template: string;
  hostname: string;
  payment_method: PaymentMethod;
  receipt_url: string | null;
  status: OrderStatus;
  admin_note: string | null;
  created_at: string;
  updated_at: string;
}

export interface Server {
  id: string;
  user_id: string;
  order_id: string;
  plan_id: string;
  ovh_service_name: string;
  ipv4: string | null;
  os_name: string;
  status: string;
  expires_at: string;
  created_at: string;
}

// Row types for joins
export interface OrderWithPlan extends Order {
  plan: Plan;
}

export interface OrderWithProfile extends Order {
  plan: Plan;
  profiles: Profile;
}

export interface ServerWithPlan extends Server {
  plan: Plan;
}

export interface ServerWithOrder extends Server {
  order: Order;
  plan: Plan;
}

// Supabase client types
export type Tables = {
  profiles: { Row: Profile; Insert: Omit<Profile, 'created_at'>; Update: Partial<Omit<Profile, 'id' | 'created_at'>> };
  plans: { Row: Plan; Insert: Omit<Plan, 'id' | 'created_at'>; Update: Partial<Omit<Plan, 'id' | 'created_at'>> };
  orders: { Row: Order; Insert: Omit<Order, 'id' | 'created_at' | 'updated_at'>; Update: Partial<Omit<Order, 'id' | 'created_at' | 'updated_at'>> };
  servers: { Row: Server; Insert: Omit<Server, 'id' | 'created_at'>; Update: Partial<Omit<Server, 'id' | 'created_at'>> };
};

export type Enums = {
  order_status: OrderStatus;
  payment_method: PaymentMethod;
};

// Helper type for RLS checks
export type UserRole = 'client' | 'admin';