interface EmptyStateIconProps {
  type: "invoices" | "clients" | "revenue" | "search";
  className?: string;
}

function EmptyStateIcon({ type, className = "w-40 h-40" }: EmptyStateIconProps) {
  switch (type) {
    case "invoices":
      return (
        <svg viewBox="0 0 160 160" fill="none" className={className} aria-hidden="true">
          <rect x="40" y="25" width="80" height="110" rx="8" stroke="#A5B4FC" strokeWidth="2" fill="#EEF2FF" />
          <line x1="55" y1="50" x2="105" y2="50" stroke="#C7D2FE" strokeWidth="2" strokeLinecap="round" />
          <line x1="55" y1="62" x2="95" y2="62" stroke="#C7D2FE" strokeWidth="2" strokeLinecap="round" />
          <line x1="55" y1="74" x2="85" y2="74" stroke="#C7D2FE" strokeWidth="2" strokeLinecap="round" />
          <line x1="55" y1="100" x2="75" y2="100" stroke="#4338CA" strokeWidth="2" strokeLinecap="round" />
          <circle cx="115" cy="35" r="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
          <path d="M111 35l3 3 5-5" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "clients":
      return (
        <svg viewBox="0 0 160 160" fill="none" className={className} aria-hidden="true">
          <circle cx="65" cy="65" r="20" fill="#EEF2FF" stroke="#A5B4FC" strokeWidth="2" />
          <circle cx="65" cy="58" r="8" fill="#C7D2FE" />
          <path d="M50 78c0-8.284 6.716-15 15-15s15 6.716 15 15" stroke="#C7D2FE" strokeWidth="2" strokeLinecap="round" />
          <circle cx="100" cy="70" r="16" fill="#EEF2FF" stroke="#A5B4FC" strokeWidth="2" />
          <circle cx="100" cy="64" r="6" fill="#C7D2FE" />
          <path d="M89 80c0-6.075 4.925-11 11-11s11 4.925 11 11" stroke="#C7D2FE" strokeWidth="2" strokeLinecap="round" />
          <circle cx="110" cy="45" r="14" fill="#EEF2FF" stroke="#6366F1" strokeWidth="1.5" />
          <line x1="110" y1="40" x2="110" y2="50" stroke="#4338CA" strokeWidth="2" strokeLinecap="round" />
          <line x1="105" y1="45" x2="115" y2="45" stroke="#4338CA" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "revenue":
      return (
        <svg viewBox="0 0 160 160" fill="none" className={className} aria-hidden="true">
          <rect x="25" y="100" width="20" height="30" rx="4" fill="#EEF2FF" stroke="#A5B4FC" strokeWidth="1.5" strokeDasharray="4 2" />
          <rect x="55" y="80" width="20" height="50" rx="4" fill="#EEF2FF" stroke="#A5B4FC" strokeWidth="1.5" strokeDasharray="4 2" />
          <rect x="85" y="60" width="20" height="70" rx="4" fill="#EEF2FF" stroke="#A5B4FC" strokeWidth="1.5" strokeDasharray="4 2" />
          <rect x="115" y="45" width="20" height="85" rx="4" fill="#EEF2FF" stroke="#A5B4FC" strokeWidth="1.5" strokeDasharray="4 2" />
          <line x1="20" y1="135" x2="140" y2="135" stroke="#E5E7EB" strokeWidth="1.5" />
        </svg>
      );
    case "search":
      return (
        <svg viewBox="0 0 160 160" fill="none" className={className} aria-hidden="true">
          <circle cx="70" cy="70" r="30" fill="#EEF2FF" stroke="#A5B4FC" strokeWidth="2" />
          <line x1="92" y1="92" x2="120" y2="120" stroke="#A5B4FC" strokeWidth="3" strokeLinecap="round" />
          <line x1="58" y1="70" x2="82" y2="70" stroke="#C7D2FE" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

interface EmptyStateProps {
  type: "invoices" | "clients" | "revenue" | "search";
  title: string;
  description: string;
  action?: React.ReactNode;
}

function EmptyState({ type, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <EmptyStateIcon type={type} />
      <h3 className="mt-4 text-lg font-semibold text-gray-800">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-gray-500">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export { EmptyState, EmptyStateIcon };
