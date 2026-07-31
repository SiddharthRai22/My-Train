import React from 'react';
import { Navigation2 } from 'lucide-react';
import { cn } from '@/utils/cn';

interface ETAChipProps {
  eta: string;
  className?: string;
}

export function ETAChip({ eta, className }: ETAChipProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 rounded-xl border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 text-[11px] font-semibold text-cyan-300 backdrop-blur-sm',
        className
      )}
    >
      <Navigation2 className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
      <span>ETA: {eta}</span>
    </div>
  );
}
