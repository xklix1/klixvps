import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPriceEGP(amount: number, options?: { arabicNumerals?: boolean }): string {
  const formatted = new Intl.NumberFormat('ar-EG', {
    style: 'currency',
    currency: 'EGP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);

  if (options?.arabicNumerals) {
    const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'] as const;
    return formatted.replace(/[0-9]/g, (digit) => digits[Number(digit)] ?? digit);
  }
  return formatted;
}

export function formatDateArabic(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('ar-EG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options,
  }).format(d);
}

export function formatRelativeTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return 'الآن';
  if (diffMins < 60) return 'منذ ' + diffMins + ' دقيقة';
  if (diffHours < 24) return 'منذ ' + diffHours + ' ساعة';
  if (diffDays < 30) return 'منذ ' + diffDays + ' يوم';

  return formatDateArabic(d);
}

export function getTimeUntilExpiration(expiresAt: string): {
  expired: boolean;
  days: number;
  hours: number;
  minutes: number;
  text: string;
} {
  const now = new Date();
  const expiry = new Date(expiresAt);
  const diffMs = expiry.getTime() - now.getTime();

  if (diffMs <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, text: 'منتهي الصلاحية' };
  }

  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

  let text = '';
  if (days > 0) text += days + ' يوم ';
  if (hours > 0) text += hours + ' ساعة ';
  if (minutes > 0) text += minutes + ' دقيقة';

  return { expired: false, days, hours, minutes, text: text.trim() || 'أقل من دقيقة' };
}

export function isValidHostname(hostname: string): boolean {
  if (hostname.length > 253) return false;
  const labels = hostname.split('.');
  for (const label of labels) {
    if (label.length === 0 || label.length > 63) return false;
    if (!/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/i.test(label)) return false;
  }
  return true;
}

export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 بايت';
  const k = 1024;
  const sizes = ['بايت', 'كيلوبايت', 'ميجابايت', 'جيجابايت', 'تيرابايت'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
    const sizeLabel = sizes[i] ?? sizes[sizes.length - 1] ?? 'بايت';
  return parseFloat((bytes / Math.pow(k, i)).toFixed(decimals)) + ' ' + sizeLabel;
}

export function formatBandwidth(bps: number): string {
  if (bps >= 1_000_000_000) return (bps / 1_000_000_000).toFixed(1) + ' جيجابت/ث';
  if (bps >= 1_000_000) return (bps / 1_000_000).toFixed(1) + ' ميجابت/ث';
  if (bps >= 1_000) return (bps / 1_000).toFixed(1) + ' كيلوبت/ث';
  return bps + ' بت/ث';
}

export function generateRandomString(length = 32): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  const randomValues = new Uint8Array(length);
  crypto.getRandomValues(randomValues);
    for (let i = 0; i < length; i++) {
    const idx = randomValues[i] ?? 0;
    result += chars[idx % chars.length] ?? 'A';
  }
  return result;
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}