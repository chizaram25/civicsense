'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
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

const QUEUE_KEY = 'civicsense-offline-queue';

function readQueue(): OfflineReport[] {
  try {
    const saved = localStorage.getItem(QUEUE_KEY);
    return saved ? (JSON.parse(saved) as OfflineReport[]) : [];
  } catch {
    return [];
  }
}

function writeQueue(queue: OfflineReport[]): void {
  try {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
  } catch {
    // Storage may be unavailable (private mode) — ignore.
  }
}

export function useOffline() {
  const [isOnline, setIsOnline] = useState(true);
  const [queue, setQueue] = useState<OfflineReport[]>([]);
  const syncingRef = useRef(false);

  useEffect(() => {
    setIsOnline(navigator.onLine);
    setQueue(readQueue());

    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);

    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);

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
      writeQueue(next);
      return next;
    });
  }, []);

  const removeFromQueue = useCallback((id: string) => {
    setQueue((prev) => {
      const next = prev.filter((r) => r.id !== id);
      writeQueue(next);
      return next;
    });
  }, []);

  const syncQueue = useCallback(async (): Promise<number> => {
    // Prevent overlapping sync runs (e.g. from re-renders or the online event).
    if (syncingRef.current) return 0;
    syncingRef.current = true;

    let synced = 0;
    try {
      // Read the latest drafts from storage so we never act on a stale snapshot.
      const drafts = readQueue();
      for (const draft of drafts) {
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
          break; // Still offline or a network error — stop and retry later.
        }
      }
    } finally {
      syncingRef.current = false;
    }

    return synced;
  }, [removeFromQueue]);

  // Auto-submit queued drafts the moment the app is online (incl. on first load).
  useEffect(() => {
    if (isOnline) {
      syncQueue();
    }
  }, [isOnline, syncQueue]);

  return { isOnline, queue, saveDraft, removeFromQueue, syncQueue, queueCount: queue.length };
}
