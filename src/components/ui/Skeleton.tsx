import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
  lines?: number;
}

export function Skeleton({
  className,
  variant = 'text',
  width,
  height,
  lines = 1,
  ...props
}: SkeletonProps) {
  if (variant === 'circular') {
    return (
      <div
        className={cn('animate-pulse rounded-full bg-slate-800', className)}
        style={{ width, height }}
        {...props}
      />
    );
  }

  if (variant === 'rectangular') {
    return (
      <div
        className={cn('animate-pulse rounded-lg bg-slate-800', className)}
        style={{ width, height }}
        {...props}
      />
    );
  }

  // Text variant - multiple lines
  return (
    <div className={cn('space-y-2', className)} {...props}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={cn(
            'animate-pulse h-4 rounded bg-slate-800',
            i === lines - 1 && 'w-3/4',
            'w-full'
          )}
          style={{ width: i === lines - 1 ? '60%' : undefined }}
        />
      ))}
    </div>
  );
}
