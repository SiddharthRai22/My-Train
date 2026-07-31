import React from 'react';
import { PackageOpen } from 'lucide-react';
import { cn } from '@/utils/cn';

interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'glass-card flex flex-col items-center justify-center rounded-3xl border border-white/8 p-14 text-center space-y-5',
        className
      )}
    >
      {/* Icon with gradient background */}
      <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500/15 to-cyan-500/10 border border-blue-500/15">
        <PackageOpen className="h-9 w-9 text-blue-400/80" />
        {/* Glow */}
        <div className="absolute inset-0 rounded-3xl bg-blue-500/10 blur-lg" />
      </div>

      <div className="space-y-2">
        {title && (
          <h3 className="font-display font-bold text-lg text-white">{title}</h3>
        )}
        {description && (
          <p className="text-sm text-slate-500 max-w-xs leading-relaxed">{description}</p>
        )}
      </div>

      {action && <div>{action}</div>}
    </div>
  );
}
