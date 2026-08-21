import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Icon from '@/components/ui/Icon';
import { getCategoryLabel, getImpactLabel } from '@/lib/utils';
import type { AIAnalysis } from '@/types';

export default function AIAnalysisCard({ analysis }: { analysis: AIAnalysis }) {
  if (!analysis || !analysis.category) {
    return null;
  }

  return (
    <Card className="bg-cs-primary-bg border-cs-teal-muted/30">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="hardware-chip-outline" className="text-lg text-cs-teal" />
        <h3 className="font-semibold text-cs-text">AI Analysis</h3>
        <Badge variant="info">Gemini AI</Badge>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-cs-text-muted mb-1">Category</p>
          <p className="font-semibold text-cs-text">
            {getCategoryLabel(analysis.category)}
          </p>
        </div>
        <div>
          <p className="text-xs text-cs-text-muted mb-1">Severity</p>
          <p className="font-semibold text-cs-text capitalize">{analysis.severity}</p>
        </div>
        <div>
          <p className="text-xs text-cs-text-muted mb-1">Impact Score</p>
          <p className="font-semibold text-cs-text">
            {analysis.impactScore}/100 — {getImpactLabel(analysis.impactScore)}
          </p>
        </div>
        <div>
          <p className="text-xs text-cs-text-muted mb-1">Suggested Department</p>
          <p className="font-semibold text-cs-text text-sm">{analysis.suggestedDepartment}</p>
        </div>
      </div>
    </Card>
  );
}
