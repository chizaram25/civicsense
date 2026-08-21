import CountUp from '@/components/ui/CountUp';
import Icon from '@/components/ui/Icon';

interface Stat {
  label: string;
  value: string | number;
  icon: string;
}

export default function StatsBar({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <div
          key={i}
          className="card-3d flex items-center gap-3 p-5 rounded-2xl bg-cs-surface border border-cs-border/40 animate-fade-up"
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <Icon name={stat.icon} className="text-2xl text-cs-brass flex-shrink-0" />
          <div>
            <p className="text-xl font-bold text-cs-text tracking-tight">
              {typeof stat.value === 'number' ? (
                <CountUp end={stat.value} />
              ) : (
                stat.value
              )}
            </p>
            <p className="text-xs font-semibold text-cs-text-muted uppercase tracking-wider">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
