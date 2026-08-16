import DashboardOverview from '@/components/dashboard/DashboardOverview';
import WardAnalytics from '@/components/dashboard/WardAnalytics';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-cs-bg">
      <DashboardOverview />
      <WardAnalytics />
    </div>
  );
}
