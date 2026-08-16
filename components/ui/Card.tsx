import { cn } from '@/lib/utils';
import { HTMLAttributes, forwardRef } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'flat';
  padding?: 'sm' | 'md' | 'lg';
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', padding = 'md', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl transition-all duration-300',
          padding === 'sm' && 'p-4',
          padding === 'md' && 'p-5 sm:p-6',
          padding === 'lg' && 'p-6 sm:p-8',
          variant === 'default' &&
            'card-3d bg-cs-surface border border-cs-border/60',
          variant === 'glass' &&
            'glass border border-white/20 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_32px_rgba(0,0,0,0.06)]',
          variant === 'flat' &&
            'bg-cs-surface-alt border border-cs-border/40',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';
export default Card;
