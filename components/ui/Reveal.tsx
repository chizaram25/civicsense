'use client';

import { ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/utils';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  className?: string;
  as?: 'div' | 'span' | 'p' | 'h2' | 'h3';
}

const hiddenTransform: Record<string, string> = {
  up: 'translateY(28px)',
  down: 'translateY(-28px)',
  left: 'translateX(-28px)',
  right: 'translateX(28px)',
  none: 'scale(0.96)',
};

/**
 * Scroll-triggered reveal — fades + slides content in when it enters the viewport.
 */
export default function Reveal({
  children,
  delay = 0,
  direction = 'up',
  className,
  as = 'div',
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  const Tag = as as 'div';

  return (
    <Tag
      ref={ref as never}
      className={cn(className)}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : hiddenTransform[direction],
        transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </Tag>
  );
}
