import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'accent';
  size?: 'sm' | 'md';
  className?: string;
}

export default function Badge({ children, variant = 'default', size = 'sm', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-lg font-semibold tracking-tight border',
        size === 'sm' ? 'px-2.5 py-0.5 text-[10px] uppercase tracking-wider' : 'px-3 py-1 text-xs uppercase tracking-wider',
        variant === 'default' && 'bg-cs-primary-bg text-cs-text-secondary border-cs-border',
        variant === 'success' && 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
        variant === 'warning' && 'bg-amber-500/10 text-amber-300 border-amber-500/30',
        variant === 'danger' && 'bg-red-500/10 text-red-300 border-red-500/30',
        variant === 'info' && 'bg-sky-500/10 text-sky-300 border-sky-500/30',
        variant === 'accent' && 'bg-cs-brass/10 text-cs-brass border-cs-brass/30',
        variant === 'neutral' && 'bg-white/5 text-cs-text-secondary border-cs-border',
        className
      )}
    >
      {children}
    </span>
  );
}
