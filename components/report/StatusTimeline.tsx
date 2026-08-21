import { cn, formatDateTime } from '@/lib/utils';
import Icon from '@/components/ui/Icon';
import type { TimelineEntry } from '@/types';

const statusConfig: Record<string, { icon: string; label: string; color: string }> = {
  submitted: { icon: 'create-outline', label: 'Reported', color: 'bg-amber-400' },
  acknowledged: { icon: 'checkmark', label: 'Acknowledged', color: 'bg-blue-500' },
  in_progress: { icon: 'construct-outline', label: 'In Progress', color: 'bg-purple-500' },
  resolved: { icon: 'checkmark-done-outline', label: 'Resolved', color: 'bg-emerald-500' },
  verified: { icon: 'trophy-outline', label: 'Verified', color: 'bg-teal-500' },
};

export default function StatusTimeline({ timeline }: { timeline: TimelineEntry[] }) {
  if (!timeline || timeline.length === 0) {
    return (
      <div className="text-sm text-cs-text-muted py-4">
        No status updates yet.
      </div>
    );
  }

  return (
    <div className="relative">
      {timeline.map((entry, i) => {
        const config = statusConfig[entry.status] || statusConfig.submitted;
        const isLast = i === timeline.length - 1;

        return (
          <div key={i} className="flex gap-4">
            {/* Timeline line + dot */}
            <div className="flex flex-col items-center">
              <div className={cn(
                'flex items-center justify-center w-8 h-8 rounded-full text-white text-sm flex-shrink-0',
                config.color
              )}>
                <Icon name={config.icon} className="text-sm" />
              </div>
              {!isLast && (
                <div className="w-0.5 flex-1 bg-cs-border my-1" />
              )}
            </div>

            {/* Content */}
            <div className={cn('pb-6', isLast && 'pb-0')}>
              <p className="font-medium text-cs-text">{config.label}</p>
              {entry.note && (
                <p className="text-sm text-cs-text-secondary mt-0.5">{entry.note}</p>
              )}
              <p className="text-xs text-cs-text-muted mt-1">
                {formatDateTime(entry.timestamp)}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
