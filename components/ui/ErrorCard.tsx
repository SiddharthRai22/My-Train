'use client';

import React from 'react';
import { EmptyState } from '@/components/ui/EmptyState';

interface ErrorCardProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export function ErrorCard({ title = 'Something went wrong', message, onRetry }: ErrorCardProps) {
  return (
    <EmptyState
      title={title}
      description={message || 'An unexpected error occurred. Please try again.'}
      action={
        onRetry ? (
          <button type="button" onClick={onRetry} className="btn-action-sm">
            Try again
          </button>
        ) : undefined
      }
    />
  );
}
