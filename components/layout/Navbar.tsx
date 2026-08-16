'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Button from '@/components/ui/Button';
import api from '@/lib/api';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<{ name: string } | null>(null);

  useEffect(() => {
    // Check if we have a stored token and decode it
    const token = api.getTokenSync();
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUser({ name: payload.email });
      } catch {
        setUser(null);
      }
    } else {
      setUser(null);
    }
  }, [pathname]);

  const handleLogout = () => {
    api.logout();
    setUser(null);
    router.push('/');
    router.refresh();
  };

  return (
    <nav className="sticky top-0 z-40 glass border-b border-cs-border/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-cs-primary text-white text-sm font-bold group-hover:bg-cs-brass transition-colors duration-300">
              C
            </span>
            <span className="hidden sm:inline font-bold text-cs-text tracking-tight text-lg">
              CivicSense
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Link href="/map" className="px-4 py-2 rounded-lg text-sm font-medium text-cs-text-secondary hover:text-cs-text hover:bg-cs-surface-alt/80 transition-colors">
              Map
            </Link>
            <Link href="/dashboard" className="px-4 py-2 rounded-lg text-sm font-medium text-cs-text-secondary hover:text-cs-text hover:bg-cs-surface-alt/80 transition-colors">
              Dashboard
            </Link>

            <div className="w-px h-5 bg-cs-border mx-3" />

            {user ? (
              <>
                <Link href="/report"><Button size="sm" variant="accent">Report</Button></Link>
                <Link href="/profile" className="px-4 py-2 rounded-lg text-sm font-medium text-cs-text-secondary hover:text-cs-text hover:bg-cs-surface-alt/80 transition-colors">Profile</Link>
                <button onClick={handleLogout} className="px-4 py-2 rounded-lg text-sm font-medium text-cs-text-muted hover:text-cs-burgundy transition-colors">Sign Out</button>
              </>
            ) : (
              <>
                <Link href="/auth/login"><Button size="sm" variant="ghost">Sign In</Button></Link>
                <Link href="/auth/register"><Button size="sm" variant="primary">Get Started</Button></Link>
              </>
            )}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg border border-cs-border/40 text-cs-text-secondary hover:text-cs-text transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-cs-border/30 py-4 space-y-1 animate-scale-in">
            {['Map', 'Dashboard'].map((label) => (
              <Link key={label} href={`/${label.toLowerCase()}`} onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 rounded-lg text-sm font-medium text-cs-text-secondary hover:text-cs-text hover:bg-cs-surface-alt/80 transition-colors">
                {label}
              </Link>
            ))}
            <div className="h-px bg-cs-border/30 mx-4 my-2" />
            {user ? (
              <>
                <Link href="/report" onClick={() => setMobileOpen(false)} className="block px-4 py-3"><Button size="sm" variant="accent" className="w-full">Report Issue</Button></Link>
                <Link href="/profile" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-lg text-sm font-medium text-cs-text-secondary">Profile</Link>
                <button onClick={() => { handleLogout(); setMobileOpen(false); }} className="block w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-cs-burgundy">Sign Out</button>
              </>
            ) : (
              <>
                <Link href="/auth/login" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-lg text-sm font-medium text-cs-text-secondary">Sign In</Link>
                <Link href="/auth/register" onClick={() => setMobileOpen(false)} className="block px-4 py-3"><Button size="sm" variant="primary" className="w-full">Get Started</Button></Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
