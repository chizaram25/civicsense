'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';
import type { IReport } from '@/types';

interface UseReportsOptions {
  wardId?: string;
  category?: string;
  status?: string;
  limit?: number;
}

export function useReports(options: UseReportsOptions = {}) {
  const [reports, setReports] = useState<IReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReports = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    setError(null);

    try {
      const res = await api.getReports({
        wardId: options.wardId,
        category: options.category,
        status: options.status,
        limit: options.limit,
      });

      if (res.success) {
        setReports(res.data || []);
      } else if (!silent) {
        setError(res.error || 'Failed to load reports');
      }
    } catch {
      if (!silent) setError('Network error');
    } finally {
      if (!silent) setLoading(false);
    }
  }, [options.wardId, options.category, options.status, options.limit]);

  useEffect(() => {
    fetchReports();
    const id = setInterval(() => fetchReports(true), 30000); // live-refresh every 30s
    return () => clearInterval(id);
  }, [fetchReports]);

  return { reports, loading, error, refetch: fetchReports };
}
