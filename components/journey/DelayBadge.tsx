import React from 'react';
import { Clock } from '@phosphor-icons/react';
import { formatDelay } from '@/utils/format';
import { cn } from '@/utils/cn';

interface DelayBadgeProps {
  delayMinutes: number;
  className?: string;
}

export function DelayBadge({ delayMinutes, className }: DelayBadgeProps) {
  const { text, badgeBg } = formatDelay(delayMinutes);

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded border px-2 py-1 type-label',
        badgeBg,
        className
      )}
    >
      <Clock size={12} weight="bold" />
      <span>{text}</span>
    </span>
  );
}
