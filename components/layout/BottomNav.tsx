'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const navItems = [
  {
    href: '/',
    label: 'Home',
    icon: (
      <Icon>
        <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z" />
      </Icon>
    ),
  },
  {
    href: '/map',
    label: 'Map',
    icon: (
      <Icon>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </Icon>
    ),
  },
  {
    href: '/report',
    label: 'Report',
    icon: (
      <Icon>
        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" />
        <circle cx="12" cy="13" r="3" />
      </Icon>
    ),
  },
  {
    href: '/dashboard',
    label: 'Stats',
    icon: (
      <Icon>
        <path d="M3 3v18h18" />
        <path d="M18 17V9" />
        <path d="M13 17V5" />
        <path d="M8 17v-3" />
      </Icon>
    ),
  },
  {
    href: '/profile',
    label: 'You',
    icon: (
      <Icon>
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </Icon>
    ),
  },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-4 pb-6">
      <div className="mx-auto flex w-full max-w-md items-center justify-between rounded-full border border-cs-border/50 bg-cs-surface/85 px-6 py-3 shadow-2xl backdrop-blur-xl">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== '/' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'group flex flex-col items-center gap-1 transition',
                isActive ? 'text-cs-text' : 'text-cs-text-muted hover:text-cs-text'
              )}
            >
              <span
                className={cn(
                  'rounded-full p-1.5 transition',
                  isActive && 'bg-cs-brass/20 group-hover:bg-cs-brass/30'
                )}
              >
                <span className={cn('block', isActive && 'text-cs-brass-light')}>
                  {item.icon}
                </span>
              </span>
              <span
                className={cn(
                  'text-[10px] tracking-tight',
                  isActive ? 'font-semibold' : 'font-medium'
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
