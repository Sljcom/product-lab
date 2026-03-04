interface EmptyStateProps {
  illustration?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export default function EmptyState({ illustration, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {illustration && <div className="mb-6">{illustration}</div>}
      <h3 className="text-lg font-bold text-warm-900 mb-1">{title}</h3>
      {description && <p className="text-sm text-warm-600 max-w-xs mb-6">{description}</p>}
      {action && <div>{action}</div>}
    </div>
  );
}
