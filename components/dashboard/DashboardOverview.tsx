'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import api from '@/lib/api';
import Icon from '@/components/ui/Icon';
import { getCategoryIcon, getCategoryLabel, timeAgo, truncate } from '@/lib/utils';
import type { IReport, Severity, ReportStatus } from '@/types';

// ──────────────────────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────────────────────
interface TrendPoint {
  label: string;
  value: number;
}

interface CategoryStat {
  name: string;
  icon: string;
  count: number;
}

interface RecentRow {
  id: string;
  title: string;
  category: string;
  icon: string;
  severity: Severity;
  status: ReportStatus;
  image: string | null;
  location: string;
  timeAgo: string;
}

// ──────────────────────────────────────────────────────────────
// Style maps (semantic — functional, not decorative)
// ──────────────────────────────────────────────────────────────
const severityStyles: Record<Severity, string> = {
  low: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
  medium: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
  high: 'text-orange-300 border-orange-500/30 bg-orange-500/10',
  critical: 'text-red-400 border-red-500/30 bg-red-500/10',
};

const statusLabel: Record<ReportStatus, string> = {
  submitted: 'Submitted',
  acknowledged: 'Acknowledged',
  in_progress: 'In progress',
  resolved: 'Resolved',
  verified: 'Verified',
};

const statusColor: Record<ReportStatus, string> = {
  submitted: 'text-zinc-400',
  acknowledged: 'text-zinc-300',
  in_progress: 'text-amber-300',
  resolved: 'text-emerald-300',
  verified: 'text-emerald-300',
};

const card =
  'rounded-2xl border border-cs-border bg-cs-surface transition-all duration-200 hover:border-cs-border-bold/60 hover:bg-cs-surface-alt/50';

// ──────────────────────────────────────────────────────────────
// Sparkline — crisp monochrome SVG line, no gradient fill
// ──────────────────────────────────────────────────────────────
function Sparkline({ data }: { data: TrendPoint[] }) {
  const width = 640;
  const height = 120;
  const pad = 12;
  const values = data.map((d) => d.value);
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const range = max - min || 1;

  const points = data.map((d, i) => {
    const x = pad + (i / Math.max(data.length - 1, 1)) * (width - pad * 2);
    const y = height - pad - ((d.value - min) / range) * (height - pad * 2);
    return [x, y] as const;
  });

  const line = points.map(([x, y]) => `${x},${y}`).join(' ');
  const last = points[points.length - 1];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-28 w-full"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {[0.25, 0.5, 0.75].map((t) => (
        <line
          key={t}
          x1={pad}
          x2={width - pad}
          y1={height * t}
          y2={height * t}
          stroke="#27272a"
          strokeWidth={1}
        />
      ))}
      <polyline
        points={line}
        fill="none"
        stroke="#d4d4d8"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {last && <circle cx={last[0]} cy={last[1]} r={4} fill="#fafafa" />}
    </svg>
  );
}

// ──────────────────────────────────────────────────────────────
// Helpers — derive real metrics from live reports
// ──────────────────────────────────────────────────────────────
function buildTrend(reports: IReport[]): TrendPoint[] {
  const days: TrendPoint[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 6; i >= 0; i--) {
    const start = new Date(today);
    start.setDate(today.getDate() - i);
    const end = new Date(start);
    end.setDate(start.getDate() + 1);

    const count = reports.filter((r) => {
      const t = new Date(r.createdAt);
      return t >= start && t < end;
    }).length;

    const label = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][start.getDay()];
    days.push({ label, value: count });
  }
  return days;
}

// ──────────────────────────────────────────────────────────────
// Dashboard Overview
// ──────────────────────────────────────────────────────────────
export default function DashboardOverview() {
  const [reports, setReports] = useState<IReport[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async (silent = false) => {
      try {
        const res = await api.getReports({ limit: 1000, sort: 'newest' });
        if (!active) return;
        if (res.success) {
          const rows = (res.data ?? []) as IReport[];
          setReports(rows);
          setTotal(res.total ?? rows.length);
          setError(false);
        } else if (!silent) {
          setError(true);
        }
      } catch {
        if (active && !silent) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    const id = setInterval(() => load(true), 30000); // live-refresh every 30s
    return () => {
      active = false;
      clearInterval(id);
    };
  }, []);

  const derived = useMemo(() => {
    const resolved = reports.filter(
      (r) => r.status === 'resolved' || r.status === 'verified'
    ).length;
    const open = total - resolved;
    const closureRate = total > 0 ? Math.round((resolved / total) * 100) : 0;

    const counts: Record<string, number> = {};
    reports.forEach((r) => {
      counts[r.category] = (counts[r.category] || 0) + 1;
    });
    const categories: CategoryStat[] = Object.entries(counts)
      .map(([name, count]) => ({
        name: getCategoryLabel(name),
        icon: getCategoryIcon(name),
        count,
      }))
      .sort((a, b) => b.count - a.count);

    const trend = buildTrend(reports);
    const thisWeek = trend.reduce((a, b) => a + b.value, 0);

    // Week-over-week delta
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const lastWeekStart = new Date(today);
    lastWeekStart.setDate(today.getDate() - 14);
    const lastWeekEnd = new Date(today);
    lastWeekEnd.setDate(today.getDate() - 7);
    const lastWeek = reports.filter((r) => {
      const t = new Date(r.createdAt);
      return t >= lastWeekStart && t < lastWeekEnd;
    }).length;
    const delta = lastWeek > 0 ? Math.round(((thisWeek - lastWeek) / lastWeek) * 100) : null;

    const recent: RecentRow[] = reports.slice(0, 6).map((r) => ({
      id: r._id,
      title: r.title,
      category: getCategoryLabel(r.category),
      icon: getCategoryIcon(r.category),
      severity: r.severity,
      status: r.status,
      image: r.photos?.[0]?.url ?? null,
      location: r.location?.address || r.wardName || 'Unassigned',
      timeAgo: timeAgo(r.createdAt),
    }));

    const topCategory = categories[0];
    const openRate = total > 0 ? Math.round((open / total) * 100) : 0;
    const confidence = Math.min(96, 55 + reports.length * 3);

    return {
      resolved,
      open,
      closureRate,
      categories,
      trend,
      thisWeek,
      delta,
      recent,
      topCategory,
      openRate,
      confidence,
    };
  }, [reports, total]);

  // Loading skeleton
  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-8 h-10 w-56 animate-pulse rounded-lg bg-cs-surface" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={`h-40 animate-pulse rounded-2xl border border-cs-border bg-cs-surface ${
                i === 0 ? 'sm:col-span-2 lg:col-span-4' : i === 1 || i === 2 ? 'lg:col-span-1' : 'lg:col-span-2'
              }`}
            />
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-4 text-center">
        <p className="text-sm text-zinc-400">Couldn&apos;t load your dashboard.</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded-lg border border-cs-border bg-cs-surface px-4 py-2 text-sm text-zinc-200 transition-colors hover:border-cs-border-bold/60 hover:bg-cs-surface-alt/50"
        >
          Retry
        </button>
      </div>
    );
  }

  // Empty state — no reports yet
  if (total === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-4 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cs-border bg-cs-surface text-2xl">
          <Icon name="file-tray-outline" className="text-zinc-500" />
        </div>
        <h2 className="mt-6 text-xl font-semibold text-zinc-100">No reports yet</h2>
        <p className="mt-2 max-w-sm text-sm text-zinc-400">
          Your community hasn&apos;t reported any issues. Once reports come in, your analytics will
          appear here in real time.
        </p>
        <Link
          href="/report"
          className="mt-6 rounded-lg bg-cs-brass px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cs-brass-light"
        >
          Report the first issue
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Header */}
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-subheading sm:text-heading font-semibold text-zinc-100">
            Civic Overview
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Real-time issue intelligence across all wards
          </p>
        </div>
        <div className="flex items-center gap-2 self-start rounded-full border border-cs-border bg-cs-surface px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="font-mono text-xs tracking-wider text-zinc-400">LIVE</span>
        </div>
      </header>

      {/* Bento grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {/* Hero metric — total reports */}
        <section className={`${card} p-6 sm:col-span-2 lg:col-span-4`}>
          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                Total reports
              </p>
              <p className="mt-3 text-4xl font-semibold tabular-nums tracking-tight text-zinc-100 sm:text-5xl">
                {total.toLocaleString()}
              </p>
              <p className="mt-2 text-sm text-zinc-400">
                <span className="font-mono text-zinc-200">{derived.thisWeek}</span> in the last 7
                days
              </p>
            </div>
            {derived.delta !== null && (
              <span
                className={`rounded-full border px-2.5 py-1 font-mono text-xs ${
                  derived.delta >= 0
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                    : 'border-red-500/30 bg-red-500/10 text-red-400'
                }`}
              >
                {derived.delta >= 0 ? '+' : ''}
                {derived.delta}%
              </span>
            )}
          </div>
          <div className="mt-6">
            <Sparkline data={derived.trend} />
          </div>
          <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-zinc-500">
            {derived.trend.map((t) => (
              <span key={t.label}>{t.label}</span>
            ))}
          </div>
        </section>

        {/* Stat — resolved */}
        <section className={`${card} p-6 lg:col-span-1`}>
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">Resolved</p>
          <p className="mt-3 text-3xl font-semibold tabular-nums text-zinc-100">
            {derived.resolved.toLocaleString()}
          </p>
          <p className="mt-2 text-sm text-zinc-400">
            <span className="font-mono text-emerald-300">{derived.closureRate}%</span> closure rate
          </p>
        </section>

        {/* Stat — open */}
        <section className={`${card} p-6 lg:col-span-1`}>
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">Open</p>
          <p className="mt-3 text-3xl font-semibold tabular-nums text-zinc-100">
            {derived.open.toLocaleString()}
          </p>
          <p className="mt-2 text-sm text-zinc-400">awaiting resolution</p>
        </section>

        {/* Trend chart */}
        <section className={`${card} p-6 sm:col-span-2 lg:col-span-4`}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-medium text-zinc-200">Report volume</h2>
            <span className="font-mono text-[11px] text-zinc-500">7 DAYS</span>
          </div>
          <Sparkline data={derived.trend} />
          <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-zinc-500">
            {derived.trend.map((t) => (
              <span key={t.label}>{t.label}</span>
            ))}
          </div>
        </section>

        {/* Category breakdown */}
        <section className={`${card} p-6 sm:col-span-2 lg:col-span-2`}>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-sm font-medium text-zinc-200">By category</h2>
            <span className="font-mono text-[11px] text-zinc-500">
              {derived.categories.length}
            </span>
          </div>
          <div className="space-y-4">
            {derived.categories.map((c) => {
              const max = Math.max(...derived.categories.map((x) => x.count), 1);
              const pct = Math.round((c.count / max) * 100);
              return (
                <div key={c.name}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="flex items-center text-zinc-300">
                      <Icon name={c.icon} className="mr-1.5 text-base" />
                      {c.name}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">{c.count}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-cs-surface-alt">
                    <div
                      className="h-full rounded-full bg-zinc-300 transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Signals */}
        <section className={`${card} p-6 sm:col-span-1 lg:col-span-2`}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-medium text-zinc-200">Signals</h2>
            <span className="rounded-md border border-cs-border bg-cs-surface-alt px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
              LIVE
            </span>
          </div>
          {derived.topCategory ? (
            <p className="text-sm leading-relaxed text-zinc-400">
              <span className="text-zinc-200">{derived.topCategory.name}</span> is the
              most-reported issue ({derived.topCategory.count} report
              {derived.topCategory.count === 1 ? '' : 's'}).{' '}
              <span className="text-zinc-200">{derived.openRate}%</span> of all reports are still
              open.
            </p>
          ) : (
            <p className="text-sm leading-relaxed text-zinc-400">
              Not enough data to surface signals yet.
            </p>
          )}
          <div className="mt-5">
            <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-zinc-500">
              <span>SAMPLE CONFIDENCE</span>
              <span className="text-zinc-300">{derived.confidence}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-cs-surface-alt">
              <div
                className="h-full rounded-full bg-zinc-300"
                style={{ width: `${derived.confidence}%` }}
              />
            </div>
          </div>
        </section>

        {/* Recent reports */}
        <section className={`${card} p-6 sm:col-span-2 lg:col-span-4`}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-medium text-zinc-200">Recent reports</h2>
            <Link
              href="/map"
              className="font-mono text-[11px] text-zinc-400 transition-colors hover:text-zinc-100"
            >
              VIEW ALL →
            </Link>
          </div>
          <ul className="divide-y divide-zinc-800">
            {derived.recent.map((report) => (
              <li key={report.id}>
                <Link
                  href={`/report/${report.id}`}
                  className="group flex items-center gap-4 py-3"
                >
                  {report.image ? (
                    <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg border border-cs-border">
                      <Image
                        src={report.image}
                        alt={report.title}
                        fill
                        sizes="48px"
                        className="object-cover transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg border border-cs-border bg-cs-surface-alt text-xl">
                      <Icon name={report.icon} className="text-zinc-400" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-zinc-200 group-hover:text-zinc-100">
                      {truncate(report.title, 60)}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-xs text-zinc-500">
                      {report.location} · {report.timeAgo}
                    </p>
                  </div>
                  <span
                    className={`hidden rounded-full border px-2 py-0.5 text-[11px] font-medium sm:inline-flex ${severityStyles[report.severity]}`}
                  >
                    {report.severity}
                  </span>
                  <span
                    className={`hidden w-24 font-mono text-[11px] md:inline-flex ${statusColor[report.status]}`}
                  >
                    {statusLabel[report.status]}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
