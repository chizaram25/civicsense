'use client';

import { useMemo } from 'react';
import { useWardStats } from '@/hooks/useWardStats';
import WardScorecard from './WardScorecard';
import TrendChart from './TrendChart';
import CategoryBreakdown from './CategoryBreakdown';
import PredictiveInsights from './PredictiveInsights';
import Card from '@/components/ui/Card';
import { SkeletonList } from '@/components/ui/Skeleton';

export default function WardAnalytics() {
  const { wards, insights, trends, loading } = useWardStats();

  // Derive a daily total line + per-category counts from the raw trend rows
  const { dailyTrend, categoryCounts } = useMemo(() => {
    const byDate: Record<string, number> = {};
    const counts: Record<string, number> = {};

    trends.forEach((t) => {
      byDate[t.date] = (byDate[t.date] || 0) + t.count;
      counts[t.category] = (counts[t.category] || 0) + t.count;
    });

    return {
      dailyTrend: Object.entries(byDate)
        .map(([date, count]) => ({ date, count }))
        .sort((a, b) => a.date.localeCompare(b.date)),
      categoryCounts: counts,
    };
  }, [trends]);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 space-y-12">
      {/* Ward Scorecards */}
      <section>
        <header className="mb-6">
          <h2 className="text-subheading sm:text-heading-sm font-bold text-cs-text">
            Ward Scorecards
          </h2>
          <p className="mt-1 text-sm text-cs-text-secondary">
            Response times, resolution rates, and satisfaction by ward
          </p>
        </header>

        {loading ? (
          <SkeletonList count={3} />
        ) : wards.length === 0 ? (
          <Card className="py-12 text-center text-sm text-cs-text-muted">
            No wards configured yet.
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {wards.map((ward, i) => (
              <WardScorecard key={ward._id} ward={ward} rank={i + 1} />
            ))}
          </div>
        )}
      </section>

      {/* Trends + Categories */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="mb-4 font-semibold text-cs-text">Report Trends</h3>
          <TrendChart data={dailyTrend} />
        </Card>
        <Card>
          <h3 className="mb-4 font-semibold text-cs-text">Issue Categories</h3>
          <CategoryBreakdown data={categoryCounts} />
        </Card>
      </section>

      {/* Predictive Insights */}
      <section>
        <header className="mb-6">
          <h2 className="text-subheading sm:text-heading-sm font-bold text-cs-text">
            Predictive Insights
          </h2>
          <p className="mt-1 text-sm text-cs-text-secondary">
            AI-detected trends across wards
          </p>
        </header>
        <PredictiveInsights insights={insights} />
      </section>
    </div>
  );
}
