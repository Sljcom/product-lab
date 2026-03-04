interface IconProps {
  className?: string;
}

export function RainIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M8 12a8 8 0 0 1 16 0c3 0 4 2 4 4s-2 4-5 4H5c-3 0-5-2-5-4s1-4 4-4" />
      <path d="M10 24l-1 3M16 24l-1 3M22 24l-1 3" strokeOpacity="0.7" />
    </svg>
  );
}

export function ThunderIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 12a8 8 0 0 1 16 0c3 0 4 2 4 4s-2 4-5 4H5c-3 0-5-2-5-4s1-4 4-4" />
      <path d="M15 20l-3 6h5l-2 5" strokeWidth="2" />
    </svg>
  );
}

export function WindIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M4 10h16a3 3 0 1 0-3-3" />
      <path d="M4 16h20a3 3 0 1 1-3 3" />
      <path d="M4 22h12a3 3 0 1 0-3-3" />
    </svg>
  );
}

export function OceanIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M2 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0 4 2 6 0" />
      <path d="M2 22c2-2 4-2 6 0s4 2 6 0 4-2 6 0 4 2 6 0" opacity="0.6" />
      <path d="M2 10c2-2 4-2 6 0s4 2 6 0 4-2 6 0 4 2 6 0" opacity="0.3" />
    </svg>
  );
}

export function ForestIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M16 4l-8 12h4l-5 8h18l-5-8h4L16 4z" />
      <path d="M16 24v6" strokeLinecap="round" />
    </svg>
  );
}

export function BirdsIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M4 16c3-4 6-4 8 0" />
      <path d="M12 16c3-4 6-4 8 0" />
      <path d="M18 10c3-4 6-4 8 0" opacity="0.5" />
    </svg>
  );
}

export function CreekIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M8 4c0 4-4 8 0 12s0 8 0 12" />
      <path d="M16 4c0 4-4 8 0 12s0 8 0 12" opacity="0.7" />
      <path d="M24 4c0 4-4 8 0 12s0 8 0 12" opacity="0.4" />
    </svg>
  );
}

export function CafeIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 14h16v10a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4V14z" />
      <path d="M22 16h2a3 3 0 0 1 0 6h-2" />
      <path d="M10 4v4M14 4v4M18 4v4" opacity="0.5" />
    </svg>
  );
}

export function CityTrafficIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <rect x="4" y="14" width="18" height="10" rx="2" />
      <circle cx="9" cy="24" r="2" />
      <circle cx="19" cy="24" r="2" />
      <path d="M8 14V8l4-2h6l4 2v6" />
    </svg>
  );
}

export function KeyboardIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="10" width="28" height="16" rx="2" />
      <path d="M6 14h2M10 14h2M14 14h2M18 14h2M22 14h2" />
      <path d="M8 18h2M12 18h2M16 18h2M20 18h2" />
      <path d="M10 22h12" />
    </svg>
  );
}

export function LibraryIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 28h24" />
      <path d="M8 28V8l4-4 4 4v20" />
      <path d="M20 28V12h8v16" />
      <path d="M11 12h2M11 16h2M11 20h2" />
    </svg>
  );
}

export function FireplaceIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M16 4c-4 6-8 10-4 16 2 3 6 3 8 0 4-6 0-10-4-16z" />
      <path d="M16 12c-2 3-3 5-1 8 1 1.5 3 1.5 4 0 2-3 0-5-3-8z" opacity="0.6" />
    </svg>
  );
}

export function FanIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="16" cy="16" r="2" />
      <path d="M16 14c-1-6 2-10 6-10s4 4-2 10" strokeLinecap="round" />
      <path d="M18 16c6-1 10 2 10 6s-4 4-10-2" strokeLinecap="round" />
      <path d="M16 18c1 6-2 10-6 10s-4-4 2-10" strokeLinecap="round" />
      <path d="M14 16c-6 1-10-2-10-6s4-4 10 2" strokeLinecap="round" />
    </svg>
  );
}

export function AcHumIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="8" width="24" height="16" rx="2" />
      <path d="M8 16h16M8 12h16M8 20h16" opacity="0.5" />
      <path d="M12 24v2M20 24v2" />
    </svg>
  );
}

export function WindChimesIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M8 4h16" strokeWidth="2" />
      <path d="M10 4v14M14 4v18M18 4v12M22 4v16" />
      <circle cx="10" cy="19" r="1" fill="currentColor" />
      <circle cx="14" cy="23" r="1" fill="currentColor" />
      <circle cx="18" cy="17" r="1" fill="currentColor" />
      <circle cx="22" cy="21" r="1" fill="currentColor" />
    </svg>
  );
}

export function LofiBeatsIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M6 20V12M10 22V10M14 18V14M18 22V10M22 20V12M26 18V14" />
      <circle cx="16" cy="28" r="2" />
    </svg>
  );
}

export function SoftPianoIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <rect x="2" y="8" width="28" height="18" rx="2" />
      <path d="M6 8v10M10 8v10M14 8v10M18 8v10M22 8v10M26 8v10" />
      <path d="M8 8v6M12 8v6M20 8v6M24 8v6" strokeWidth="3" opacity="0.3" />
    </svg>
  );
}

export function AmbientPadsIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="16" cy="16" r="12" opacity="0.2" />
      <circle cx="16" cy="16" r="8" opacity="0.4" />
      <circle cx="16" cy="16" r="4" opacity="0.6" />
      <circle cx="16" cy="16" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function WhiteNoiseIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M2 16h2l2-4 2 8 2-6 2 4 2-8 2 10 2-6 2 4 2-4 2 6 2-8 2 4h2" />
    </svg>
  );
}

export function PinkNoiseIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M2 16h2l2-3 2 5 2-4 2 3 2-5 2 7 2-4 2 3 2-2 2 4 2-5 2 3h2" />
    </svg>
  );
}

export function BrownNoiseIcon({ className = "size-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M2 16h2l2-2 2 3 2-2 2 2 2-3 2 4 2-2 2 2 2-1 2 2 2-3 2 2h2" />
    </svg>
  );
}

export const SOUND_ICON_MAP: Record<string, React.FC<IconProps>> = {
  rain: RainIcon,
  thunder: ThunderIcon,
  wind: WindIcon,
  ocean: OceanIcon,
  forest: ForestIcon,
  birds: BirdsIcon,
  creek: CreekIcon,
  cafe: CafeIcon,
  "city-traffic": CityTrafficIcon,
  keyboard: KeyboardIcon,
  library: LibraryIcon,
  fireplace: FireplaceIcon,
  fan: FanIcon,
  "ac-hum": AcHumIcon,
  "wind-chimes": WindChimesIcon,
  "lofi-beats": LofiBeatsIcon,
  "soft-piano": SoftPianoIcon,
  "ambient-pads": AmbientPadsIcon,
  "white-noise": WhiteNoiseIcon,
  "pink-noise": PinkNoiseIcon,
  "brown-noise": BrownNoiseIcon,
};
