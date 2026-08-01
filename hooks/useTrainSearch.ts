'use client';

import { useMemo, useState, useEffect, useRef } from 'react';
import { searchLocalTrains } from '@/lib/trains-db';
import { SearchResult } from '@/types/train';

/**
 * Hybrid search hook:
 * 1. Instantly returns local DB results (offline, no quota, zero latency).
 * 2. When local DB has zero results for a name query, falls back to the live
 *    /api/search route (RailRadar lookup) which covers all ~12,000 Indian trains.
 */
export function useTrainSearch(query: string) {
  const [liveResults, setLiveResults] = useState<SearchResult[] | null>(null);
  const [isLiveLoading, setIsLiveLoading] = useState(false);
  const [isLiveError, setIsLiveError] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  // Local DB results — instant, synchronous
  const localResults = useMemo<SearchResult[]>(() => {
    const results = searchLocalTrains(query);
    return results.map((t) => ({
      id: t.number,
      number: t.number,
      name: t.name,
      origin: { code: t.fromCode, name: t.from },
      destination: { code: t.toCode, name: t.to },
    }));
  }, [query]);

  const q = query.trim();
  const isNumeric = /^\d+$/.test(q);
  // Trigger live search when: query exists, not purely numeric, and local DB found nothing
  const shouldFetchLive = q.length >= 2 && !isNumeric && localResults.length === 0;

  useEffect(() => {
    // Reset live results whenever query changes
    setLiveResults(null);
    setIsLiveError(false);

    if (!shouldFetchLive) {
      setIsLiveLoading(false);
      return;
    }

    // Cancel previous in-flight request
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setIsLiveLoading(true);

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/search?query=${encodeURIComponent(q)}`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error(`Search API ${res.status}`);
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setLiveResults(json.data);
        } else {
          setLiveResults([]);
        }
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          setIsLiveError(true);
          setLiveResults([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLiveLoading(false);
        }
      }
    }, 200); // small extra debounce on top of caller's debounce

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [q, shouldFetchLive]);

  // Decide what to surface:
  // - If local has results → use them (instant, no loading)
  // - Else if live is loading → return loading state with empty data
  // - Else if live has results → use them
  // - Else → empty
  const data = localResults.length > 0
    ? localResults
    : (liveResults ?? []);

  const isLoading = localResults.length === 0 && isLiveLoading;
  const isError = localResults.length === 0 && isLiveError;

  return { data, isLoading, isError, isLiveSearch: shouldFetchLive };
}
