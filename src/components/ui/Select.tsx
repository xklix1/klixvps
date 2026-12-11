import { forwardRef, SelectHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
  options: SelectOption[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, hint, options, placeholder, id, ...props }, ref) => {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className='w-full'>
        {label && (
          <label htmlFor={selectId} className='block text-sm font-medium text-muted-foreground mb-1.5'>
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={cn(
            'w-full px-4 py-2.5 bg-background border rounded-md text-foreground appearance-none',
            'transition-colors duration-150',
            'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            error && 'border-destructive focus:ring-destructive',
            !error && 'border-border hover:border-muted-foreground/50',
            className
          )}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? selectId + '-error' : hint ? selectId + '-hint' : undefined}
          {...props}
        >
          {placeholder && (
            <option value='' disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        {error && (
          <p id={selectId + '-error'} className='mt-1.5 text-sm text-destructive' role='alert'>
            {error}
          </p>
        )}
        {hint && !error && (
          <p id={selectId + '-hint'} className='mt-1.5 text-sm text-muted-foreground'>
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';