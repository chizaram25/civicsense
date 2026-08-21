import Icon from '@/components/ui/Icon';

interface EmptyStateProps {
  icon?: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export default function EmptyState({ icon = 'file-tray-outline', title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center animate-pop-in">
      <Icon name={icon} className="text-6xl mb-6 animate-float text-cs-text-muted" />
      <h3 className="text-xl font-bold text-cs-text mb-2 tracking-tight">{title}</h3>
      <p className="text-cs-text-secondary max-w-sm mb-8 leading-relaxed">{description}</p>
      {action}
    </div>
  );
}
