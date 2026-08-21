'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import Icon from '@/components/ui/Icon';

const navItems = [
  { href: '/', label: 'Home', icon: 'home-outline', iconActive: 'home' },
  { href: '/map', label: 'Map', icon: 'location-outline', iconActive: 'location' },
  { href: '/report', label: 'Report', icon: 'camera-outline', iconActive: 'camera' },
  { href: '/dashboard', label: 'Stats', icon: 'stats-chart-outline', iconActive: 'stats-chart' },
  { href: '/profile', label: 'You', icon: 'person-outline', iconActive: 'person' },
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
                <Icon
                  name={isActive ? item.iconActive : item.icon}
                  className={cn('block h-5 w-5', isActive && 'text-cs-brass-light')}
                />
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
