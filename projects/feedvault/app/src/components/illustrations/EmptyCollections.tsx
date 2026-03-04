interface EmptyCollectionsProps {
  className?: string;
}

export default function EmptyCollections({ className }: EmptyCollectionsProps) {
  return (
    <svg
      width="200"
      height="160"
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Folder tab */}
      <path d="M40 60h45l10-12h65a8 8 0 0 1 8 8v60a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8V60z"
        stroke="currentColor" strokeWidth="2" fill="none" opacity="0.4" />
      {/* Plus inside folder */}
      <line x1="100" y1="85" x2="100" y2="105" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      <line x1="90" y1="95" x2="110" y2="95" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}
