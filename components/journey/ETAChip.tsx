import React from 'react';
import { NavigationArrow } from '@phosphor-icons/react';
import { cn } from '@/utils/cn';

interface ETAChipProps {
  eta: string;
  className?: string;
}

export function ETAChip({ eta, className }: ETAChipProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 rounded bg-[#00D09C] px-2.5 py-1 type-label text-[#1A1A1A]',
        className
      )}
    >
      <NavigationArrow size={13} weight="bold" />
      <span>ETA: {eta}</span>
    </div>
  );
}
