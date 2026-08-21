import ReportCard from '@/components/report/ReportCard';
import EmptyState from '@/components/ui/EmptyState';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import type { IReport } from '@/types';

export default function RecentReports({ reports }: { reports: IReport[] }) {
  if (!reports || reports.length === 0) {
    return (
      <EmptyState
        icon="file-tray-outline"
        title="No reports yet"
        description="Be the first to report a civic issue in your community."
        action={
          <Link href="/report">
            <Button variant="primary">Report an Issue</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((report) => (
          <ReportCard key={report._id} report={report} />
        ))}
      </div>
    </div>
  );
}
