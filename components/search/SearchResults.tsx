'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Train, Clock } from 'lucide-react';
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
        <Skeleton className="h-16 w-full rounded-2xl" />
        <Skeleton className="h-16 w-full rounded-2xl" />
        <Skeleton className="h-16 w-full rounded-2xl" />
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="py-8 text-center text-xs text-slate-400 space-y-1">
        <p className="font-semibold text-slate-300">No matching trains found</p>
        <p className="text-slate-500">Try searching by number like 12951 or name like Rajdhani.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2 py-1">
      {results.map((train, idx) => (
        <motion.div
          key={train.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15, delay: idx * 0.03 }}
        >
          <Link
            href={`/train/${train.number || train.id}`}
            onClick={() => {
              addRecentSearch(train);
              if (onSelectTrain) onSelectTrain(train);
            }}
            className="group flex items-center justify-between rounded-2xl border border-white/8 bg-white/5 p-3.5 transition-all duration-200 hover:border-blue-500/30 hover:bg-blue-500/10 hover:shadow-lg"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all border border-blue-500/15">
                <Train className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-blue-500/15 border border-blue-500/25 px-2 py-0.5 font-mono text-xs font-bold text-blue-300">
                    {train.number}
                  </span>
                  <h4 className="font-semibold text-white group-hover:text-blue-300 transition-colors text-sm truncate">
                    {train.name}
                  </h4>
                </div>
                {(train.origin?.name || train.destination?.name) && (
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400 truncate">
                    <span>{train.origin.name} ({train.origin.code})</span>
                    <ArrowRight className="h-3 w-3 text-slate-500 flex-shrink-0" />
                    <span>{train.destination.name} ({train.destination.code})</span>
                  </div>
                )}
              </div>
            </div>

            {train.duration && (
              <div className="hidden sm:flex items-center gap-1.5 rounded-xl bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300 border border-white/10">
                <Clock className="h-3.5 w-3.5 text-blue-400" />
                {train.duration}
              </div>
            )}
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
