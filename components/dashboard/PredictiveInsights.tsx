import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Icon from '@/components/ui/Icon';
import { getCategoryLabel } from '@/lib/utils';
import type { PredictiveInsight } from '@/types';

interface PredictiveInsightsProps {
  insights: PredictiveInsight[];
}

export default function PredictiveInsights({ insights }: PredictiveInsightsProps) {
  if (!insights || insights.length === 0) {
    return (
      <Card>
        <div className="flex items-center gap-2 mb-2">
          <Icon name="sparkles-outline" className="text-lg text-cs-brass" />
          <h3 className="font-semibold text-cs-text">Predictive Insights</h3>
        </div>
        <p className="text-sm text-cs-text-muted">
          Not enough data yet. Insights will appear as more reports are submitted across wards.
        </p>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-center gap-2 mb-4">
        <Icon name="sparkles-outline" className="text-lg text-cs-brass" />
        <h3 className="font-semibold text-cs-text">Predictive Insights</h3>
        <Badge variant="info" size="sm">AI</Badge>
      </div>

      <div className="space-y-3">
        {insights.slice(0, 5).map((insight) => (
          <div
            key={insight.id}
            className="flex items-start gap-3 p-3 rounded-xl bg-cs-bg border border-cs-border"
          >
            <Icon
              name={
                insight.trend === 'rising'
                  ? 'trending-up-outline'
                  : insight.trend === 'falling'
                    ? 'trending-down-outline'
                    : 'stats-chart-outline'
              }
              className="text-xl mt-0.5 text-cs-text-muted flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="font-medium text-sm text-cs-text">{insight.wardName}</span>
                <Badge
                  variant={insight.trend === 'rising' ? 'danger' : insight.trend === 'falling' ? 'success' : 'neutral'}
                  size="sm"
                >
                  {getCategoryLabel(insight.category)}
                </Badge>
              </div>
              <p className="text-sm text-cs-text-secondary">{insight.prediction}</p>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="text-xs text-cs-text-muted">
                  {insight.percentageChange > 0 ? '+' : ''}{insight.percentageChange}%
                </span>
                <span className="text-xs text-cs-text-muted">•</span>
                <span className="text-xs text-cs-text-muted">{insight.confidence}% confidence</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
