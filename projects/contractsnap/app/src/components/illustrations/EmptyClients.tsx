import clsx from "clsx";

interface EmptyClientsProps {
  className?: string;
}

export default function EmptyClients({ className }: EmptyClientsProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={clsx("w-[200px]", className)}
    >
      {/* Back card in stack */}
      <rect
        x="44"
        y="22"
        width="100"
        height="70"
        rx="6"
        fill="#F0FDFA"
        stroke="#99F6E4"
        strokeWidth="1.5"
      />

      {/* Middle card in stack */}
      <rect
        x="38"
        y="30"
        width="100"
        height="70"
        rx="6"
        fill="#F0FDFA"
        stroke="#99F6E4"
        strokeWidth="1.5"
      />

      {/* Front card / address book entry */}
      <rect
        x="32"
        y="38"
        width="100"
        height="70"
        rx="6"
        fill="white"
        stroke="#0D9488"
        strokeWidth="1.5"
      />

      {/* Book binding edge */}
      <line
        x1="42"
        y1="42"
        x2="42"
        y2="104"
        stroke="#14B8A6"
        strokeWidth="1"
        strokeDasharray="3 3"
      />

      {/* Person avatar circle */}
      <circle
        cx="62"
        cy="62"
        r="10"
        fill="#F0FDFA"
        stroke="#0D9488"
        strokeWidth="1.5"
      />
      {/* Person head */}
      <circle cx="62" cy="59" r="4" fill="#0D9488" opacity="0.4" />
      {/* Person body */}
      <path
        d="M54 72C54 67.6 57.6 64 62 64C66.4 64 70 67.6 70 72"
        fill="#0D9488"
        opacity="0.3"
      />

      {/* Name line */}
      <rect x="80" y="56" width="40" height="3" rx="1.5" fill="#94A3B8" />

      {/* Detail lines */}
      <rect x="80" y="64" width="30" height="2" rx="1" fill="#E2E8F0" />

      {/* Contact info lines */}
      <rect x="52" y="82" width="60" height="2" rx="1" fill="#E2E8F0" />
      <rect x="52" y="90" width="48" height="2" rx="1" fill="#E2E8F0" />
      <rect x="52" y="98" width="54" height="2" rx="1" fill="#E2E8F0" />

      {/* Plus button circle */}
      <circle
        cx="148"
        cy="92"
        r="20"
        fill="white"
        stroke="#0D9488"
        strokeWidth="2"
      />
      <circle
        cx="148"
        cy="92"
        r="20"
        fill="#F0FDFA"
      />
      <circle
        cx="148"
        cy="92"
        r="20"
        fill="none"
        stroke="#0D9488"
        strokeWidth="2"
      />

      {/* Plus icon */}
      <line
        x1="148"
        y1="82"
        x2="148"
        y2="102"
        stroke="#0F766E"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="138"
        y1="92"
        x2="158"
        y2="92"
        stroke="#0F766E"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Small decorative dots */}
      <circle cx="150" cy="30" r="2" fill="#14B8A6" opacity="0.3" />
      <circle cx="162" cy="44" r="1.5" fill="#0D9488" opacity="0.2" />
      <circle cx="155" cy="120" r="1.5" fill="#14B8A6" opacity="0.25" />
    </svg>
  );
}
