'use client';

import { cn } from '@/lib/utils';
import Icon from '@/components/ui/Icon';
import type { ReportCategory, ReportStatus } from '@/types';

const categories: { value: ReportCategory | 'all'; label: string; icon: string }[] = [
  { value: 'all', label: 'All', icon: 'globe-outline' },
  { value: 'pothole', label: 'Potholes', icon: 'alert-circle-outline' },
  { value: 'streetlight', label: 'Lights', icon: 'bulb-outline' },
  { value: 'garbage', label: 'Garbage', icon: 'trash-outline' },
  { value: 'drainage', label: 'Drainage', icon: 'rainy-outline' },
  { value: 'road', label: 'Roads', icon: 'car-outline' },
  { value: 'flooding', label: 'Flooding', icon: 'umbrella-outline' },
];

const statuses: { value: ReportStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All Status' },
  { value: 'submitted', label: 'New' },
  { value: 'in_progress', label: 'Active' },
  { value: 'resolved', label: 'Resolved' },
];

interface MapFiltersProps {
  selectedCategory: string;
  selectedStatus: string;
  onCategoryChange: (cat: string) => void;
  onStatusChange: (status: string) => void;
}

export default function MapFilters({
  selectedCategory,
  selectedStatus,
  onCategoryChange,
  onStatusChange,
}: MapFiltersProps) {
  return (
    <div className="space-y-3">
      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => onCategoryChange(cat.value)}
            className={cn(
              'flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all border',
              selectedCategory === cat.value
                ? 'bg-cs-primary text-white border-cs-primary shadow-sm'
                : 'bg-cs-surface text-cs-text-secondary border-cs-border hover:border-cs-primary/30'
            )}
          >
            <Icon name={cat.icon} className="text-base" />
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Status */}
      <div className="flex gap-2">
        {statuses.map((s) => (
          <button
            key={s.value}
            onClick={() => onStatusChange(s.value)}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-all border',
              selectedStatus === s.value
                ? 'bg-cs-text text-white border-cs-text'
                : 'bg-cs-surface text-cs-text-secondary border-cs-border hover:border-cs-text/20'
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
