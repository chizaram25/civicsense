'use client';

import { useEffect } from 'react';

/**
 * Registers the PWA service worker (public/sw.js) once on mount so the app
 * shell is cached and available offline.
 */
export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;

    const register = () => {
      navigator.serviceWorker
        .register('/sw.js')
        .catch(() => {
          // Registration is best-effort; the app works fine without it.
        });
    };

    if (document.readyState === 'complete') {
      register();
    } else {
      window.addEventListener('load', register, { once: true });
    }
  }, []);

  return null;
}
