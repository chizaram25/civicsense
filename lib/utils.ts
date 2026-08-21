export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatDateTime(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export function timeAgo(dateString: string): string {
  const now = new Date();
  const seconds = Math.floor((now.getTime() - new Date(dateString).getTime()) / 1000);
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return formatDate(dateString);
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'submitted': return 'bg-amber-500/10 text-amber-300 border-amber-500/30';
    case 'acknowledged': return 'bg-blue-500/10 text-blue-300 border-blue-500/30';
    case 'in_progress': return 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30';
    case 'resolved': return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30';
    case 'verified': return 'bg-teal-500/10 text-teal-300 border-teal-500/30';
    default: return 'bg-white/5 text-cs-text-secondary border-cs-border';
  }
}

// Returns the Ionicons glyph name for a report category.
export function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    pothole: 'alert-circle-outline', streetlight: 'bulb-outline', garbage: 'trash-outline',
    drainage: 'rainy-outline', water: 'water-outline', electricity: 'flash-outline',
    road: 'car-outline', vandalism: 'brush-outline', flooding: 'umbrella-outline',
    noise: 'volume-high-outline', other: 'clipboard-outline',
  };
  return icons[category] || 'clipboard-outline';
}

export function getCategoryLabel(category: string): string {
  return category.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function getSeverityColor(severity: string): string {
  switch (severity) {
    case 'critical': return 'bg-red-500/10 text-red-300 border-red-500/30';
    case 'high': return 'bg-orange-500/10 text-orange-300 border-orange-500/30';
    case 'medium': return 'bg-amber-500/10 text-amber-300 border-amber-500/30';
    case 'low': return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30';
    default: return 'bg-white/5 text-cs-text-secondary border-cs-border';
  }
}

export function getImpactLabel(score: number): string {
  if (score >= 80) return 'Critical Impact';
  if (score >= 60) return 'High Impact';
  if (score >= 40) return 'Moderate Impact';
  if (score >= 20) return 'Low Impact';
  return 'Minimal Impact';
}

export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 3) + '...';
}
