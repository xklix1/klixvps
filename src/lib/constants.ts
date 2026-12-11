/**
 * Application constants and configuration
 */

// Supported OS templates (must match provider catalog exactly)
export const OS_TEMPLATES = [
  'Ubuntu 24.04',
  'Ubuntu 22.04',
  'Debian 12',
  'Windows Server 2022 Standard (Desktop)',
  'Windows Server 2019 Standard (Desktop)',
] as const;

export type OsTemplate = (typeof OS_TEMPLATES)[number];

// Payment methods
export const PAYMENT_METHODS = [
  { value: 'instapay', label: 'InstaPay', handleEnv: 'NEXT_PUBLIC_INSTAPAY_HANDLE' },
  { value: 'vodafone_cash', label: 'Vodafone Cash', numberEnv: 'NEXT_PUBLIC_VODAFONE_NUMBER' },
] as const;

export type PaymentMethod = (typeof PAYMENT_METHODS)[number]['value'];

// Order statuses (matching database enum)
export const ORDER_STATUSES = [
  'pending_approval',
  'provisioning',
  'active',
  'rejected',
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

// Server statuses (Provider VpsStateEnum)
export const SERVER_STATUSES = [
  'installing',
  'running',
  'stopped',
  'stopping',
  'rebooting',
  'maintenance',
  'backuping',
  'upgrading',
  'rescued',
] as const;

export type ServerStatus = (typeof SERVER_STATUSES)[number];

// Default datacenter for Egyptian users (lowest latency)
export const DEFAULT_DATACENTER = 'GRA'; // Gravelines, France

// Available datacenters in EU region
export const EU_DATACENTERS = [
  { code: 'GRA', name: 'Gravelines, France' },
  { code: 'SBG', name: 'Strasbourg, France' },
  { code: 'DE', name: 'Frankfurt, Germany' },
  { code: 'UK', name: 'London, UK' },
  { code: 'EU-WEST-RBX', name: 'Roubaix, France' },
  { code: 'EU-SOUTH-MIL', name: 'Milan, Italy' },
  { code: 'WAW', name: 'Warsaw, Poland' },
] as const;

// Rate limit configurations
export const RATE_LIMITS = {
  auth: { windowMs: 15 * 60 * 1000, max: 10 },
  orders: { windowMs: 60 * 1000, max: 5 },
  servers: { windowMs: 60 * 1000, max: 30 },
} as const;

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const MAX_PAGE_SIZE = 50;

// File upload limits
export const RECEIPT_MAX_SIZE = 5 * 1024 * 1024; // 5MB
export const RECEIPT_ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;

// Session
export const SESSION_COOKIE_NAME = 'sb-session';

// RTL locale
export const DEFAULT_LOCALE = 'ar';
export const SUPPORTED_LOCALES = ['ar', 'en'] as const;
