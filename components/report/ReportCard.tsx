import Link from 'next/link';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Icon from '@/components/ui/Icon';
import { timeAgo, getCategoryIcon, getCategoryLabel, getSeverityColor, truncate } from '@/lib/utils';
import type { IReport } from '@/types';

export default function ReportCard({ report }: { report: IReport }) {
  return (
    <Link href={`/report/${report._id}`}>
      <Card className="cursor-pointer h-full group">
        {/* Photo */}
        {report.photos.length > 0 ? (
          <div className="relative -mx-5 -mt-5 sm:-mx-6 sm:-mt-6 mb-4 overflow-hidden rounded-t-2xl border-b border-cs-border">
            <img
              src={report.photos[0].url}
              alt={report.title}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
            <div className="absolute top-3 right-3">
              <span className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${getSeverityColor(report.severity)}`}>
                {report.severity}
              </span>
            </div>
          </div>
        ) : (
          <div className="relative -mx-5 -mt-5 sm:-mx-6 sm:-mt-6 mb-4 h-48 bg-cs-surface-alt rounded-t-2xl border-b border-cs-border flex items-center justify-center">
            <Icon name={getCategoryIcon(report.category)} className="text-5xl text-cs-text-muted" />
          </div>
        )}

        {/* Content */}
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-cs-text leading-snug tracking-tight">
              {truncate(report.title, 80)}
            </h3>
            <Icon name={getCategoryIcon(report.category)} className="text-xl flex-shrink-0 text-cs-text-muted" />
          </div>

          <p className="text-sm text-cs-text-secondary line-clamp-2 leading-relaxed">
            {truncate(report.description, 120)}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="neutral">{getCategoryLabel(report.category)}</Badge>
            <Badge
              variant={
                report.status === 'verified' ? 'success' :
                report.status === 'resolved' ? 'info' :
                report.status === 'in_progress' ? 'accent' :
                'warning'
              }
            >
              {report.status.replace('_', ' ')}
            </Badge>
          </div>

          <div className="flex items-center justify-between text-xs font-medium text-cs-text-muted pt-2 border-t-2 border-cs-border">
            <span className="flex items-center gap-1">
              <Icon name="location-outline" className="text-sm" />
              {truncate(report.location.address || 'Location tagged', 28)}
            </span>
            <span>{timeAgo(report.createdAt)}</span>
          </div>

          {/* Impact bar */}
          {report.impactScore > 0 && (
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-cs-border rounded-full overflow-hidden border border-cs-border-bold/20">
                <div
                  className="h-full rounded-full bg-cs-brass transition-all duration-500"
                  style={{ width: `${report.impactScore}%` }}
                />
              </div>
              <span className="text-[10px] font-black text-cs-text-secondary uppercase tracking-wider">
                Impact {report.impactScore}
              </span>
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
}
