import React from 'react';
import { Package } from '@phosphor-icons/react/dist/ssr';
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
        'card-axel flex flex-col items-center justify-center p-12 text-center space-y-5',
        className
      )}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA] text-[#E85A8A]">
        <Package size={28} weight="bold" />
      </div>

      <div className="space-y-2 max-w-sm">
        {title && <h3 className="font-sans text-lg font-semibold text-[#1A1A1A]">{title}</h3>}
        {description && <p className="type-body text-[#6B7280]">{description}</p>}
      </div>

      {action && <div>{action}</div>}
    </div>
  );
}
