'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Train, Clock } from '@phosphor-icons/react';
import { SearchResult } from '@/types/train';
import { useSearchStore } from '@/store/search';
import { Skeleton } from '@/components/ui/Skeleton';

interface SearchResultsProps {
  results?: SearchResult[];
  isLoading?: boolean;
  onSelectTrain?: (train: SearchResult) => void;
}

export function SearchResults({
  results = [],
  isLoading = false,
  onSelectTrain,
}: SearchResultsProps) {
  const addRecentSearch = useSearchStore((state) => state.addRecentSearch);

  if (isLoading) {
    return (
      <div className="space-y-2 py-2">
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="py-8 text-center text-sm text-[#6B7280] space-y-1">
        <p className="font-semibold text-[#1A1A1A]">No matching trains found</p>
        <p>Try searching by number like 12951 or name like Rajdhani.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2 py-1">
      {results.map((train) => (
        <Link
          key={train.id}
          href={`/train/${train.number || train.id}`}
          onClick={() => {
            addRecentSearch(train);
            if (onSelectTrain) onSelectTrain(train);
          }}
          className="card-axel group flex items-center justify-between p-4 hover:border-[#E85A8A] transition-colors"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] text-[#E85A8A] group-hover:bg-[#E85A8A] group-hover:text-white transition-colors">
              <Train size={20} weight="bold" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="badge-success">{train.number}</span>
                <h4 className="font-sans font-semibold text-[#1A1A1A] text-sm truncate">
                  {train.name}
                </h4>
              </div>
              {(train.origin?.name || train.destination?.name) && (
                <div className="mt-1 flex items-center gap-1.5 text-xs text-[#6B7280] truncate">
                  <span>
                    {train.origin.name} ({train.origin.code})
                  </span>
                  <ArrowRight size={12} weight="bold" className="flex-shrink-0" />
                  <span>
                    {train.destination.name} ({train.destination.code})
                  </span>
                </div>
              )}
            </div>
          </div>

          {train.duration && (
            <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-[#F8F9FA] px-3 py-1.5 type-label text-[#1A1A1A] border border-[#E5E7EB]">
              <Clock size={14} weight="bold" className="text-[#E85A8A]" />
              <span>{train.duration}</span>
            </div>
          )}
        </Link>
      ))}
    </div>
  );
}
