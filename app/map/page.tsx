'use client';

import { useState, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import MapFilters from '@/components/map/MapFilters';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { useReports } from '@/hooks/useReports';
import type { IReport } from '@/types';

const IssueMap = dynamic(() => import('@/components/map/IssueMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] rounded-2xl bg-cs-surface border border-cs-border flex items-center justify-center">
      <LoadingSpinner label="Loading map..." />
    </div>
  ),
});

export default function MapPage() {
  const router = useRouter();
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const mapWrapRef = useRef<HTMLDivElement>(null);

  const { reports, loading } = useReports({ category, status, limit: 100 });

  const handleReportClick = useCallback(
    (report: IReport) => {
      router.push(`/report/${report._id}`);
    },
    [router]
  );

  const onMove = (e: React.MouseEvent) => {
    const rect = mapWrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * -5, y: y * -4 });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-cs-text">Issue Map</h1>
        <p className="text-cs-text-secondary mt-1">
          Explore reported issues across your community
        </p>
      </div>

      <div className="mb-4">
        <MapFilters
          selectedCategory={category}
          selectedStatus={status}
          onCategoryChange={setCategory}
          onStatusChange={setStatus}
        />
      </div>

      {loading ? (
        <div className="w-full h-[500px] rounded-2xl bg-cs-surface border border-cs-border flex items-center justify-center">
          <LoadingSpinner label="Loading reports..." />
        </div>
      ) : (
        <div
          ref={mapWrapRef}
          onMouseMove={onMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          className="perspective-3d"
          style={{ perspective: '1600px' }}
        >
          <div
            className="rounded-2xl"
            style={{
              transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
              transition: 'transform 0.25s ease-out',
              boxShadow:
                '0 30px 60px -20px rgba(26,29,35,0.4), 0 60px 120px -30px rgba(26,29,35,0.3)',
            }}
          >
            <IssueMap reports={reports} onReportClick={handleReportClick} />
          </div>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between text-sm text-cs-text-muted">
        <span>{reports.length} issues visible</span>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-red-600" /> Critical</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-orange-500" /> High</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-amber-400" /> Medium</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-emerald-500" /> Low</span>
        </div>
      </div>
    </div>
  );
}
