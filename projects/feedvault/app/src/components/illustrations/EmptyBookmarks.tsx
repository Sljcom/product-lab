interface EmptyBookmarksProps {
  className?: string;
}

export default function EmptyBookmarks({ className }: EmptyBookmarksProps) {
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
      {/* Bookmark ribbon outline */}
      <path
        d="M70 25h60a8 8 0 0 1 8 8v90l-38-22-38 22V33a8 8 0 0 1 8-8z"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        opacity="0.4"
      />
      {/* Content lines */}
      <line x1="85" y1="50" x2="115" y2="50" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <line x1="85" y1="62" x2="115" y2="62" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
      <line x1="85" y1="74" x2="108" y2="74" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.2" />
    </svg>
  );
}
