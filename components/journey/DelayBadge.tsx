import React from 'react';
import { Clock } from 'lucide-react';
import { formatDelay } from '@/utils/format';
import { cn } from '@/utils/cn';

interface DelayBadgeProps {
  delayMinutes: number;
  className?: string;
}

export function DelayBadge({ delayMinutes, className }: DelayBadgeProps) {
  const { text, badgeBg } = formatDelay(delayMinutes);

  // Determine severity for glow
  const isOnTime = delayMinutes <= 0;
  const isMild = delayMinutes > 0 && delayMinutes <= 15;
  const isSevere = delayMinutes > 30;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-bold tracking-tight backdrop-blur-sm transition-all',
        isOnTime && 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400',
        isMild && 'border-amber-500/25 bg-amber-500/10 text-amber-400',
        !isOnTime && !isMild && isSevere && 'border-rose-500/25 bg-rose-500/10 text-rose-400',
        !isOnTime && !isMild && !isSevere && 'border-orange-500/25 bg-orange-500/10 text-orange-400',
        badgeBg,
        className
      )}
    >
      <Clock className="h-3 w-3" />
      {text}
    </span>
  );
}
