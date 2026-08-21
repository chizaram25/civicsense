'use client';

import { useEffect, useState, use } from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import StatusTimeline from '@/components/report/StatusTimeline';
import AIAnalysisCard from '@/components/report/AIAnalysisCard';
import VerifyResolution from '@/components/report/VerifyResolution';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Icon from '@/components/ui/Icon';
import { getStatusColor, getCategoryIcon, getCategoryLabel, getSeverityColor, formatDateTime, getImpactLabel } from '@/lib/utils';
import { useToast } from '@/components/ui/Toast';
import api from '@/lib/api';
import type { IReport } from '@/types';

export default function ReportDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { toast } = useToast();
  const [report, setReport] = useState<IReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [upvoting, setUpvoting] = useState(false);

  useEffect(() => {
    async function fetchReport() {
      try {
        const res = await api.getReport(id);
        if (res.success) setReport(res.data);
      } catch {
        toast('Failed to load report', 'error');
      } finally {
        setLoading(false);
      }
    }
    fetchReport();
  }, [id, toast]);

  const handleUpvote = async () => {
    setUpvoting(true);
    try {
      const res = await api.upvoteReport(id);
      if (res.success && report) {
        setReport({
          ...report,
          upvoteCount: res.data.upvoteCount,
        });
        toast(res.data.hasUpvoted ? 'Upvoted!' : 'Upvote removed', 'info');
      }
    } catch {
      toast('Failed to upvote', 'error');
    } finally {
      setUpvoting(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading report..." />;
  if (!report) return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <Icon name="search-outline" className="text-5xl text-cs-text-muted" />
      <h1 className="text-xl font-bold text-cs-text mt-4">Report not found</h1>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12 animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Icon name={getCategoryIcon(report.category)} className="text-2xl text-cs-text-muted" />
            <Badge variant="neutral">{getCategoryLabel(report.category)}</Badge>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(report.status)}`}>
              {report.status.replace('_', ' ')}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-cs-text">{report.title}</h1>
          <p className="text-sm text-cs-text-muted mt-1">
            Reported by {report.userName} • {formatDateTime(report.createdAt)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleUpvote}
            loading={upvoting}
          >
            <Icon name="thumbs-up-outline" className="text-base" /> {report.upvoteCount}
          </Button>
        </div>
      </div>

      {/* Photo */}
      {report.photos.length > 0 && (
        <div className="mb-6 rounded-2xl overflow-hidden">
          <img
            src={report.photos[0].url}
            alt={report.title}
            className="w-full max-h-96 object-cover"
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <Card>
            <h3 className="font-semibold text-cs-text mb-2">Description</h3>
            <p className="text-cs-text-secondary whitespace-pre-wrap">{report.description}</p>
          </Card>

          {/* AI Analysis */}
          {report.aiAnalysis && <AIAnalysisCard analysis={report.aiAnalysis} />}

          {/* Status Timeline */}
          <Card>
            <h3 className="font-semibold text-cs-text mb-4">Status Timeline</h3>
            <StatusTimeline timeline={report.timeline} />
          </Card>

          {/* Verification */}
          {report.status === 'resolved' && <VerifyResolution reportId={report._id} />}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <Card>
            <h4 className="font-semibold text-cs-text mb-3">Impact Assessment</h4>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-cs-text-muted">Severity</p>
                <span className={`inline-block mt-1 px-2.5 py-1 rounded-full text-xs font-bold ${getSeverityColor(report.severity)}`}>
                  {report.severity.toUpperCase()}
                </span>
              </div>
              <div>
                <p className="text-xs text-cs-text-muted">Impact Score</p>
                <p className="font-bold text-lg text-cs-text">{report.impactScore}/100</p>
                <p className="text-xs text-cs-text-secondary">{getImpactLabel(report.impactScore)}</p>
              </div>
              <div>
                <p className="text-xs text-cs-text-muted">Location</p>
                <p className="text-sm text-cs-text">{report.location.address}</p>
              </div>
              <div>
                <p className="text-xs text-cs-text-muted">Ward</p>
                <p className="text-sm text-cs-text">{report.wardName}</p>
              </div>
            </div>
          </Card>

          <Card>
            <h4 className="font-semibold text-cs-text mb-3">Community</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-cs-text-secondary">Upvotes</span>
                <span className="font-bold text-cs-text">{report.upvoteCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-cs-text-secondary">Verifications</span>
                <span className="font-bold text-cs-text">{report.verifiedBy?.length || 0}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
