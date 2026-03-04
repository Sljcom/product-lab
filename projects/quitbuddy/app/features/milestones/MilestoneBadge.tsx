import { cn } from '@/lib/utils';
import { Award } from 'lucide-react';

interface MilestoneBadgeProps {
  daysCount: number;
  badgeName: string;
  habitName?: string;
  size?: 'sm' | 'md' | 'lg';
  awarded?: boolean;
  className?: string;
}

export function MilestoneBadge({
  daysCount,
  badgeName,
  habitName,
  size = 'md',
  awarded = true,
  className,
}: MilestoneBadgeProps) {
  const sizeClasses = {
    sm: 'w-20 h-20',
    md: 'w-28 h-28',
    lg: 'w-40 h-40',
  };

  const numberSizes = {
    sm: '1.5rem',
    md: '2.2rem',
    lg: '3.5rem',
  };

  return (
    <div
      className={cn(
        'flex flex-col items-center gap-2',
        !awarded && 'opacity-40 grayscale',
        className
      )}
    >
      <div
        className={cn(
          'relative rounded-full flex items-center justify-center',
          sizeClasses[size],
          awarded
            ? 'bg-gradient-to-b from-[#F5C842] to-[#E6A800]'
            : 'bg-[#E8E4DE]'
        )}
        role="img"
        aria-label={`${badgeName} milestone badge${!awarded ? ' (not yet earned)' : ''}`}
      >
        {/* Outer ring */}
        <div className="absolute inset-2 rounded-full border-2 border-white/40" />

        {/* Days number */}
        <div className="flex flex-col items-center">
          <span
            style={{
              fontFamily: 'Fraunces, serif',
              fontWeight: 300,
              fontSize: numberSizes[size],
              color: awarded ? '#2D3142' : '#7A7F88',
              lineHeight: 1,
            }}
          >
            {daysCount >= 365 ? '1yr' : daysCount >= 30 ? `${Math.floor(daysCount / 30)}mo` : daysCount}
          </span>
        </div>
      </div>

      <div className="text-center">
        <p className="text-xs font-semibold text-[#2D3142] leading-tight">
          {badgeName}
        </p>
        {habitName && (
          <p className="text-xs text-[#7A7F88] mt-0.5 truncate max-w-[80px]">
            {habitName}
          </p>
        )}
      </div>
    </div>
  );
}

export function MilestoneCelebration({
  badgeName,
  daysCount,
  onClose,
}: {
  badgeName: string;
  daysCount: number;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D3142]/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl p-8 mx-4 max-w-xs w-full text-center shadow-2xl">
        <div className="flex justify-center mb-4">
          <MilestoneBadge daysCount={daysCount} badgeName={badgeName} size="lg" />
        </div>

        <h2
          className="text-2xl font-medium text-[#2D3142] mb-2"
          style={{ fontFamily: 'Fraunces, serif' }}
        >
          Milestone unlocked!
        </h2>
        <p className="text-sm text-[#7A7F88] mb-6 leading-relaxed">
          You&apos;ve reached{' '}
          <strong className="text-[#2D3142]">{badgeName}</strong>. This is a big
          deal. Be proud of yourself.
        </p>

        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 h-10 rounded-xl border border-[#E8E4DE] text-sm font-medium text-[#7A7F88] hover:bg-[#FAF7F2]"
          >
            Close
          </button>
          <button
            className="flex-1 h-10 rounded-xl bg-[#4A7C59] text-white text-sm font-medium hover:bg-[#5E9970] flex items-center justify-center gap-1.5"
            onClick={onClose}
          >
            <Award size={15} />
            Share
          </button>
        </div>
      </div>
    </div>
  );
}
