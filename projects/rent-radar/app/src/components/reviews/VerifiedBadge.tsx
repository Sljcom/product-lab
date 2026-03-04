import { ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VerifiedBadgeProps {
  animated?: boolean;
  className?: string;
}

export default function VerifiedBadge({ animated = false, className }: VerifiedBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-badge',
        'text-xs font-heading font-semibold text-verified-green bg-mint-wash',
        animated && 'animate-pulse-badge',
        className
      )}
    >
      <ShieldCheck className="size-3.5" />
      Verified Tenant
    </span>
  );
}
