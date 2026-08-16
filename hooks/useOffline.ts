'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';

interface OfflineReport {
  id: string;
  title: string;
  description: string;
  category: string;
  photoDataUrl: string | null;
  lat: number | null;
  lng: number | null;
  timestamp: number;
}

export function useOffline() {
  const [isOnline, setIsOnline] = useState(true);
  const [queue, setQueue] = useState<OfflineReport[]>([]);

  useEffect(() => {
    setIsOnline(navigator.onLine);

    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);

    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);

    // Load queue from localStorage
    try {
      const saved = localStorage.getItem('civicsense-offline-queue');
      if (saved) setQueue(JSON.parse(saved));
    } catch {
      // ignore
    }

    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  const saveDraft = useCallback((report: Omit<OfflineReport, 'id' | 'timestamp'>) => {
    const draft: OfflineReport = {
      ...report,
      id: `draft-${Date.now()}`,
      timestamp: Date.now(),
    };
    setQueue((prev) => {
      const next = [...prev, draft];
      localStorage.setItem('civicsense-offline-queue', JSON.stringify(next));
      return next;
    });
  }, []);

  const removeFromQueue = useCallback((id: string) => {
    setQueue((prev) => {
      const next = prev.filter((r) => r.id !== id);
      localStorage.setItem('civicsense-offline-queue', JSON.stringify(next));
      return next;
    });
  }, []);

  const syncQueue = useCallback(async (): Promise<number> => {
    let synced = 0;
    for (const draft of queue) {
      try {
        const res = await api.createReport({
          title: draft.title,
          description: draft.description,
          category: draft.category,
          lat: draft.lat!,
          lng: draft.lng!,
          photoDataUrl: draft.photoDataUrl || undefined,
        });
        if (res.success) {
          removeFromQueue(draft.id);
          synced++;
        }
      } catch {
        break; // Stop syncing on failure
      }
    }
    return synced;
  }, [queue, removeFromQueue]);

  return { isOnline, queue, saveDraft, removeFromQueue, syncQueue, queueCount: queue.length };
}
