import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Icon from '@/components/ui/Icon';
import type { IWard } from '@/types';

interface WardScorecardProps {
  ward: IWard;
  rank?: number;
}

function StatItem({ label, value, suffix = '' }: { label: string; value: number | string; suffix?: string }) {
  return (
    <div className="text-center">
      <p className="text-2xl font-bold text-cs-text">
        {typeof value === 'number' ? value.toLocaleString() : value}{suffix}
      </p>
      <p className="text-xs text-cs-text-muted mt-0.5">{label}</p>
    </div>
  );
}

export default function WardScorecard({ ward, rank }: WardScorecardProps) {
  const { stats } = ward;

  const satisfactionColor =
    stats.citizenSatisfaction >= 80 ? 'text-emerald-400' :
    stats.citizenSatisfaction >= 60 ? 'text-amber-400' :
    'text-cs-burgundy';

  return (
    <Card className="hover:-translate-y-1 transition-all duration-150 cursor-pointer">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            {rank && (
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-cs-primary text-white text-xs font-bold">
                {rank}
              </span>
            )}
            <h3 className="font-semibold text-cs-text">{ward.name}</h3>
          </div>
          <p className="text-xs text-cs-text-muted mt-0.5">Ward {ward.code}</p>
        </div>
        <Badge variant={stats.citizenSatisfaction >= 70 ? 'success' : 'warning'}>
          <span className="flex items-center gap-1">
            <Icon name={stats.citizenSatisfaction >= 70 ? 'thumbs-up-outline' : 'eye-outline'} className="text-xs" />
            {stats.citizenSatisfaction}% satisfaction
          </span>
        </Badge>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-4 py-3 border-y border-cs-border">
        <StatItem label="Total Reports" value={stats.totalReports} />
        <StatItem label="Resolved" value={stats.resolvedReports} />
        <StatItem label="Response Time" value={stats.avgResponseHours.toFixed(1)} suffix="h" />
      </div>

      {/* Citizen satisfaction bar */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs text-cs-text-secondary mb-1.5">
          <span>Citizen Satisfaction</span>
          <span className={`font-bold ${satisfactionColor}`}>{stats.citizenSatisfaction}%</span>
        </div>
        <div className="h-2 bg-cs-border rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              stats.citizenSatisfaction >= 80 ? 'bg-emerald-500' :
              stats.citizenSatisfaction >= 60 ? 'bg-amber-400' :
              'bg-cs-burgundy'
            }`}
            style={{ width: `${stats.citizenSatisfaction}%` }}
          />
        </div>
      </div>
    </Card>
  );
}
