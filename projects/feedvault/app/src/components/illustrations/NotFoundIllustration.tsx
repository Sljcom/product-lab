interface NotFoundIllustrationProps {
  className?: string;
}

export default function NotFoundIllustration({ className }: NotFoundIllustrationProps) {
  return (
    <svg
      width="240"
      height="180"
      viewBox="0 0 240 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Floating bookmark */}
      <path
        d="M95 30h50a6 6 0 0 1 6 6v80l-31-18-31 18V36a6 6 0 0 1 6-6z"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        opacity="0.35"
      />
      {/* Stars / dots around it */}
      <circle cx="75" cy="40" r="3" fill="currentColor" opacity="0.2" />
      <circle cx="175" cy="55" r="4" fill="currentColor" opacity="0.15" />
      <circle cx="165" cy="30" r="2" fill="currentColor" opacity="0.2" />
      <circle cx="80" cy="100" r="3" fill="currentColor" opacity="0.15" />
      {/* 404 text */}
      <text
        x="120"
        y="155"
        textAnchor="middle"
        fontSize="36"
        fontWeight="700"
        fill="currentColor"
        opacity="0.15"
        fontFamily="system-ui, sans-serif"
      >
        404
      </text>
    </svg>
  );
}
