'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';
import type { IWard, PredictiveInsight, TrendDataPoint } from '@/types';

interface WardData {
  wards: IWard[];
  insights: PredictiveInsight[];
  trends: TrendDataPoint[];
}

export function useWardStats() {
  const [data, setData] = useState<WardData>({ wards: [], insights: [], trends: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const [wardsRes, trendsRes] = await Promise.all([
        api.getWards(),
        api.getTrends(),
      ]);

      setData({
        wards: wardsRes.data || [],
        insights: (trendsRes.data as any)?.insights || [],
        trends: (trendsRes.data as any)?.trends || [],
      });
      setError(null);
    } catch {
      if (!silent) setError('Failed to load ward data');
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const id = setInterval(() => fetchData(true), 30000); // live-refresh every 30s
    return () => clearInterval(id);
  }, [fetchData]);

  return { ...data, loading, error };
}
