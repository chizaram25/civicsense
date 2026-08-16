'use client';

import { cn } from '@/lib/utils';
import { ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'accent' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-brass',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'active:scale-[0.98]',
          size === 'sm' && 'px-4 py-2 text-sm',
          size === 'md' && 'px-6 py-2.5 text-sm',
          size === 'lg' && 'px-8 py-3 text-base',
          size === 'xl' && 'px-10 py-4 text-base',
          variant === 'primary' &&
            'bg-cs-primary text-white hover:bg-cs-primary-light btn-3d',
          variant === 'accent' &&
            'bg-cs-brass text-white hover:bg-cs-brass-light btn-3d',
          variant === 'outline' &&
            'border border-cs-border bg-transparent text-cs-text hover:bg-cs-surface-alt hover:border-cs-text/20',
          variant === 'ghost' &&
            'text-cs-text-secondary hover:text-cs-text hover:bg-cs-surface-alt',
          variant === 'danger' &&
            'bg-cs-burgundy text-white hover:bg-[#c73a40] shadow-[0_2px_12px_rgba(229,72,77,0.35)]',
          className
        )}
        {...props}
      >
        {loading && (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
export default Button;
