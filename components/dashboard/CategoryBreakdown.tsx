'use client';

import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { getCategoryLabel } from '@/lib/utils';

ChartJS.register(ArcElement, Tooltip, Legend);

const CATEGORY_COLORS: Record<string, string> = {
  pothole: '#F59E0B',
  streetlight: '#8B5CF6',
  garbage: '#EF4444',
  drainage: '#3B82F6',
  water: '#06B6D4',
  electricity: '#F97316',
  road: '#78716C',
  vandalism: '#EC4899',
  flooding: '#6366F1',
  noise: '#84CC16',
  other: '#94A3B8',
};

interface CategoryBreakdownProps {
  data: Record<string, number>;
}

export default function CategoryBreakdown({ data }: CategoryBreakdownProps) {
  const entries = Object.entries(data).filter(([, count]) => count > 0);

  if (entries.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-cs-text-muted text-sm">
        No category data yet
      </div>
    );
  }

  const chartData = {
    labels: entries.map(([cat]) => getCategoryLabel(cat)),
    datasets: [
      {
        data: entries.map(([, count]) => count),
        backgroundColor: entries.map(([cat]) => CATEGORY_COLORS[cat] || '#94A3B8'),
        borderColor: '#1e1e2a',
        borderWidth: 2,
        hoverBorderWidth: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 16,
          usePointStyle: true,
          pointStyleWidth: 8,
          pointStyleHeight: 8,
          font: { size: 11 },
          color: '#c3c3cc',
        },
      },
      tooltip: {
        backgroundColor: '#1e1e2a',
        cornerRadius: 8,
        padding: 12,
      },
    },
  };

  return (
    <div className="h-72">
      <Doughnut data={chartData} options={options} />
    </div>
  );
}
