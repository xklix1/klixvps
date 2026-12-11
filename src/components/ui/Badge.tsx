import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'outline' | 'info' | 'primary';
  size?: 'sm' | 'md';
  dot?: boolean;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', dot, children, ...props }, ref) => {
    const variants = {
      default: 'bg-muted text-muted-foreground',
      success: 'bg-green-500/15 text-green-400 dark:text-green-300 border border-green-500/30',
      warning: 'bg-yellow-500/15 text-yellow-400 dark:text-yellow-300 border border-yellow-500/30',
      danger: 'bg-red-500/15 text-red-400 dark:text-red-300 border border-red-500/30',
      outline: 'bg-transparent text-foreground border border-border',
      info: 'bg-primary/15 text-primary dark:text-primary border border-primary/30',
      primary: 'bg-primary text-primary-foreground',
    };

    const sizes = {
      sm: 'px-2 py-0.5 text-xs gap-1',
      md: 'px-2.5 py-1 text-xs gap-1.5',
    };

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center font-medium rounded-md',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {dot && (
          <span
            className={cn(
              'h-1.5 w-1.5 rounded-full',
              variant === 'success' && 'bg-green-400',
              variant === 'warning' && 'bg-yellow-400',
              variant === 'danger' && 'bg-red-400',
              variant === 'default' && 'bg-muted-foreground',
              variant === 'outline' && 'bg-muted-foreground',
              variant === 'primary' && 'bg-primary-foreground'
            )}
            aria-hidden="true"
          />
        )}
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';