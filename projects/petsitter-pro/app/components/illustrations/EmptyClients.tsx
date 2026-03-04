export default function EmptyClients() {
  return (
    <svg width="160" height="140" viewBox="0 0 160 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Ground shadow */}
      <ellipse cx="80" cy="130" rx="52" ry="8" fill="#E2DDD9" />
      {/* Dog body */}
      <ellipse cx="80" cy="95" rx="32" ry="26" fill="#9FD3CA" />
      {/* Dog head */}
      <circle cx="80" cy="65" r="22" fill="#9FD3CA" />
      {/* Dog ears */}
      <ellipse cx="60" cy="56" rx="10" ry="14" fill="#2D8C7C" transform="rotate(-15 60 56)" />
      <ellipse cx="100" cy="56" rx="10" ry="14" fill="#2D8C7C" transform="rotate(15 100 56)" />
      {/* Dog eyes */}
      <circle cx="73" cy="62" r="3.5" fill="#1C1A18" />
      <circle cx="87" cy="62" r="3.5" fill="#1C1A18" />
      <circle cx="74.2" cy="60.8" r="1.2" fill="white" />
      <circle cx="88.2" cy="60.8" r="1.2" fill="white" />
      {/* Dog nose */}
      <ellipse cx="80" cy="69" rx="4" ry="2.5" fill="#1C1A18" />
      {/* Dog mouth */}
      <path d="M76 71.5 Q80 74.5 84 71.5" stroke="#1C1A18" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Dog tail */}
      <path d="M110 88 Q128 76 122 66" stroke="#9FD3CA" strokeWidth="8" fill="none" strokeLinecap="round" />
      {/* Dog paws */}
      <ellipse cx="62" cy="118" rx="10" ry="7" fill="#2D8C7C" />
      <ellipse cx="98" cy="118" rx="10" ry="7" fill="#2D8C7C" />
      {/* Sparkles */}
      <circle cx="40" cy="40" r="3" fill="#E8924A" />
      <circle cx="122" cy="30" r="2" fill="#2D8C7C" />
      <circle cx="32" cy="80" r="2" fill="#9FD3CA" />
    </svg>
  );
}
