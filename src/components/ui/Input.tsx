import { forwardRef, InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, leftIcon, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className='w-full'>
        {label && (
          <label htmlFor={inputId} className='block text-sm font-medium text-muted-foreground mb-1.5'>
            {label}
          </label>
        )}
        <div className='relative'>
          {leftIcon && (
            <div className='absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none'>
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              'w-full px-4 py-2.5 bg-background border rounded-md text-foreground placeholder:text-muted-foreground',
              'transition-colors duration-150',
              'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              error && 'border-destructive focus:ring-destructive',
              !error && 'border-border hover:border-muted-foreground/50',
              leftIcon && 'pr-10',
              className
            )}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? inputId + '-error' : hint ? inputId + '-hint' : undefined}
            {...props}
          />
        </div>
        {error && (
          <p id={inputId + '-error'} className='mt-1.5 text-sm text-destructive' role='alert'>
            {error}
          </p>
        )}
        {hint && !error && (
          <p id={inputId + '-hint'} className='mt-1.5 text-sm text-muted-foreground'>
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';