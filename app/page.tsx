'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Train, ArrowRight, Sparkles, Clock, History, MapPin, Zap,
  Search, Loader2, AlertCircle, X, TrendingUp, Radio, Shield, Activity
} from 'lucide-react';
import { useTrainSearch } from '@/hooks/useTrainSearch';
import { useSearchStore } from '@/store/search';
import { SearchResult } from '@/types/train';
import { cn } from '@/utils/cn';

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debouncedValue;
}

const QUICK_TRAINS = [
  { num: '12951', name: 'Mumbai Rajdhani' },
  { num: '22436', name: 'Vande Bharat' },
  { num: '12301', name: 'Howrah Rajdhani' },
  { num: '12621', name: 'Tamil Nadu Exp' },
];

const FEATURES = [
  {
    icon: Radio,
    gradient: 'from-blue-600 to-cyan-500',
    glow: 'shadow-glow',
    title: 'Live GPS Tracking',
    desc: 'Vector map with animated live train marker, route glow polyline, and follow camera — powered by MapLibre GL.',
  },
  {
    icon: Zap,
    gradient: 'from-emerald-500 to-teal-400',
    glow: 'shadow-glow-emerald',
    title: '30s Auto-Refresh',
    desc: 'TanStack Query polls RailRadar every 30 seconds for live position, delay, ETA, and platform updates.',
  },
  {
    icon: Activity,
    gradient: 'from-amber-500 to-orange-400',
    glow: 'shadow-[0_0_20px_-4px_rgba(245,158,11,0.5)]',
    title: 'Weather & Terrain',
    desc: 'Per-station live weather from OpenWeather and elevation profiles from OpenTopography SRTM data.',
  },
  {
    icon: Shield,
    gradient: 'from-violet-500 to-purple-400',
    glow: 'shadow-[0_0_20px_-4px_rgba(139,92,246,0.5)]',
    title: 'Smart Fallbacks',
    desc: 'Built-in local train database and mock tracking so the app works even without API credentials.',
  },
];

export default function HomePage() {
  const router = useRouter();
  const { recentSearches, addRecentSearch, clearRecentSearches } = useSearchStore();
  const [inputValue, setInputValue] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);
  const debouncedQuery = useDebounce(inputValue, 350);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { data: searchResults, isLoading, isError, isLiveSearch } = useTrainSearch(debouncedQuery);

  // Whether the user typed a numeric-only train number that yielded zero DB matches
  const isNumericQuery = /^\d{4,5}$/.test(inputValue.trim());
  // No results: not loading, not error, and array is empty
  const hasNoDbResults = !isLoading && !isError && Array.isArray(searchResults) && searchResults.length === 0;
  // Show the direct-track button ONLY when there are 0 results for a numeric query
  const showDirectTrack = isNumericQuery && hasNoDbResults;

  // Reset selected index when search input changes
  useEffect(() => {
    setSelectedIndex(-1);
  }, [inputValue]);

  // ⌘K shortcut & focus-search event listener
  useEffect(() => {
    const handleFocusSearch = () => {
      inputRef.current?.focus();
      setIsSearchOpen(true);
      inputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    const keyHandler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        handleFocusSearch();
      }
    };

    const checkUrlSearch = () => {
      if (typeof window !== 'undefined') {
        const searchParams = new URLSearchParams(window.location.search);
        if (searchParams.get('search') === '1') {
          handleFocusSearch();
        }
      }
    };

    checkUrlSearch();
    window.addEventListener('keydown', keyHandler);
    window.addEventListener('focus-search', handleFocusSearch);
    window.addEventListener('popstate', checkUrlSearch);

    return () => {
      window.removeEventListener('keydown', keyHandler);
      window.removeEventListener('focus-search', handleFocusSearch);
      window.removeEventListener('popstate', checkUrlSearch);
    };
  }, []);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        !inputRef.current?.contains(e.target as Node)
      ) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSelect = (train: SearchResult) => {
    addRecentSearch(train);
    setIsSearchOpen(false);
    setInputValue('');
    router.push(`/train/${train.number}`);
  };

  const handleTrackDirect = (trainNumber: string) => {
    setIsSearchOpen(false);
    setInputValue('');
    router.push(`/train/${trainNumber}`);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const hasResults = searchResults && searchResults.length > 0;

    if (e.key === 'Escape') {
      setIsSearchOpen(false);
      inputRef.current?.blur();
      return;
    }

    if (!hasResults) {
      if (e.key === 'Enter' && inputValue.trim()) {
        e.preventDefault();
        // ONLY navigate directly if query is a valid numeric train number
        // Never pass a train name as a URL param — it causes the API fallback
        // to generate a fake "Express Train #[name]" journey
        if (isNumericQuery) {
          handleTrackDirect(inputValue.trim());
        }
        // For name queries with no results: do nothing, let user see the
        // "No matching trains found" message and type a train number
      }
      return;
    }

    // Has DB results — keyboard navigate through them
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < searchResults.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : searchResults.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < searchResults.length) {
        // User explicitly navigated with arrow keys — select highlighted item
        handleSelect(searchResults[selectedIndex]);
      } else {
        // No arrow-key selection — try exact number match, then first result
        // (safe because we only navigate via train.number, never raw input text)
        const exact = searchResults.find((t) => t.number === inputValue.trim());
        if (exact) {
          handleSelect(exact);
        } else if (searchResults.length === 1) {
          // Only one result — it's unambiguous, select it
          handleSelect(searchResults[0]);
        }
        // Multiple results & no exact match: require user to pick from list
      }
    }
  };

  const showDropdown = isSearchOpen && (inputValue || debouncedQuery);

  return (
    <div className="space-y-10 py-2">
      {/* ─── Hero ───────────────────────────────────────────────────────────── */}
      <section className="relative rounded-3xl">
        {/* Layered gradient background - clipped inside background container */}
        <div className="absolute inset-0 overflow-hidden rounded-3xl hero-noise pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950/60 to-slate-950" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(59,130,246,0.18)_0%,transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_80%,rgba(6,182,212,0.12)_0%,transparent_60%)]" />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        <div className="relative z-20 px-6 py-12 sm:px-12 sm:py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-4 py-1.5 text-[11px] font-semibold text-blue-300 backdrop-blur-sm mb-6"
            >
              <Sparkles className="h-3 w-3 text-cyan-400" />
              <span>Real-time Indian Railways Intelligence</span>
              <span className="h-1 w-1 rounded-full bg-blue-400" />
              <span className="text-cyan-400">Powered by RailRadar</span>
            </motion.div>

            {/* Heading */}
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Track Any Train
              <br />
              <span className="gradient-text">In Real-time.</span>
            </h1>

            <p className="mt-5 text-sm sm:text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
              Live GPS tracking, delay analytics, interactive route maps, and weather intelligence
              for every train across India — all in one place.
            </p>

            {/* ─── Search Input ─── */}
            <div className="mt-8 relative max-w-xl mx-auto text-left">
              <div
                className={cn(
                  'flex items-center gap-3 rounded-2xl px-4 py-3.5 transition-all duration-300 shadow-xl',
                  'bg-slate-900/80 border backdrop-blur-2xl',
                  isSearchOpen
                    ? 'border-blue-500/60 shadow-glow ring-2 ring-blue-500/20'
                    : 'border-white/10 hover:border-white/20'
                )}
              >
                {isLoading && inputValue ? (
                  <Loader2 className="h-4.5 w-4.5 flex-shrink-0 text-blue-400 animate-spin" />
                ) : (
                  <Search className={cn('h-4.5 w-4.5 flex-shrink-0 transition-colors', isSearchOpen ? 'text-blue-400' : 'text-slate-500')} />
                )}

                <input
                  ref={inputRef}
                  id="search-input"
                  type="text"
                  value={inputValue}
                  onChange={(e) => {
                    setInputValue(e.target.value);
                    setIsSearchOpen(true);
                  }}
                  onFocus={() => setIsSearchOpen(true)}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Enter train number (12951) or name (Rajdhani)..."
                  className="w-full bg-transparent text-sm font-medium text-white placeholder-slate-500 outline-none"
                />

                {inputValue && (
                  <button
                    onClick={() => { setInputValue(''); setIsSearchOpen(false); }}
                    className="flex h-6 w-6 items-center justify-center rounded-full text-slate-500 hover:bg-white/10 hover:text-slate-300 transition-colors"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}

                <kbd className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-slate-500 flex-shrink-0">
                  ⌘ K
                </kbd>
              </div>

              {/* Search Dropdown Overlay */}
              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    ref={dropdownRef}
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="absolute left-0 right-0 top-full mt-2.5 z-50 max-h-[380px] overflow-y-auto rounded-2xl border border-blue-500/25 bg-slate-900/95 backdrop-blur-2xl p-3 shadow-[0_20px_50px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
                  >
                    {/* Error state */}
                    {isError && (
                      <div className="flex items-center gap-2 py-4 text-center justify-center text-xs text-rose-400">
                        <AlertCircle className="h-4 w-4" />
                        <span>Error loading trains. Please try again.</span>
                      </div>
                    )}

                    {/* Live API loading state */}
                    {isLoading && isLiveSearch && (
                      <div className="py-5 flex flex-col items-center gap-3 text-xs text-slate-400">
                        <div className="flex items-center gap-2.5">
                          <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500" />
                          </span>
                          <span className="text-slate-300 font-semibold">Searching all trains...</span>
                        </div>
                        <p className="text-slate-600 text-center">Looking up "{debouncedQuery}" across all Indian Railways</p>
                      </div>
                    )}

                    {/* Regular local DB loading skeleton (should rarely show) */}
                    {isLoading && !isLiveSearch && (
                      <div className="space-y-2 py-1">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="h-14 rounded-xl skeleton" />
                        ))}
                      </div>
                    )}

                    {/* No results after both local + live search */}
                    {hasNoDbResults && !isLoading && (
                      <div className="py-4 space-y-3">
                        {!isNumericQuery && (
                          <div className="text-center text-xs text-slate-400 space-y-2 py-2">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 font-semibold text-xs mb-1">
                              <AlertCircle className="h-3.5 w-3.5" />
                              No train found for "{inputValue.trim()}"
                            </div>
                            <p className="text-slate-500 leading-relaxed max-w-xs mx-auto">
                              No live or offline train matched this name.<br />
                              Try using the train's <span className="text-white font-semibold">5-digit number</span> — e.g.{' '}
                              <span className="font-mono text-blue-400 font-bold">12951</span> or{' '}
                              <span className="font-mono text-blue-400 font-bold">14674</span>
                            </p>
                          </div>
                        )}
                        {isNumericQuery && !/^\d{5}$/.test(inputValue.trim()) && (
                          <div className="text-center text-xs text-slate-400 space-y-2 py-2">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-semibold text-xs mb-1">
                              <AlertCircle className="h-3.5 w-3.5" />
                              Invalid Train Number Length
                            </div>
                            <p className="text-slate-500 leading-relaxed max-w-xs mx-auto">
                              Indian Railways train numbers must be <span className="text-white font-semibold">5 digits</span>.<br />
                              Please check your input <span className="font-mono text-amber-300 font-bold">#{inputValue.trim()}</span> for typos.
                            </p>
                          </div>
                        )}
                        {showDirectTrack && /^\d{5}$/.test(inputValue.trim()) && (
                          <>
                            <div className="text-center text-xs text-slate-400 pb-1">
                              Train <span className="font-mono text-white font-bold">#{inputValue.trim()}</span> is not in offline DB — search live:
                            </div>
                            <button
                              onClick={() => handleTrackDirect(inputValue.trim())}
                              className="w-full flex items-center justify-between rounded-xl px-3.5 py-3 bg-gradient-to-r from-blue-500/20 to-cyan-500/10 text-blue-300 text-sm font-semibold hover:from-blue-500/30 hover:to-cyan-500/20 transition-all border border-blue-500/30"
                            >
                              <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500 text-white flex-shrink-0">
                                  <Train className="h-4 w-4" />
                                </div>
                                <div className="text-left">
                                  <div className="font-mono font-bold text-white text-base">#{inputValue.trim()}</div>
                                  <div className="text-[11px] text-slate-400 font-normal">Track train live via RailRadar →</div>
                                </div>
                              </div>
                              <ArrowRight className="h-5 w-5 text-cyan-400" />
                            </button>
                          </>
                        )}
                      </div>
                    )}

                    {/* Results */}
                    {searchResults && searchResults.length > 0 && (
                      <div className="space-y-1">
                        <div className="flex items-center justify-between px-2 py-1 mb-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                            {isLiveSearch && (
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/25 text-blue-400 text-[9px] font-bold tracking-wider">
                                <span className="h-1 w-1 rounded-full bg-blue-400 animate-pulse" />
                                LIVE
                              </span>
                            )}
                            {inputValue ? 'Matching Trains' : 'Popular Trains'}
                          </span>
                          <span className="text-[10px] font-mono font-medium text-slate-500">
                            {searchResults.length} result{searchResults.length > 1 ? 's' : ''}
                          </span>
                        </div>
                        {searchResults.map((train, index) => {
                          const isSelected = selectedIndex === index;
                          return (
                            <button
                              key={train.id}
                              onClick={() => handleSelect(train)}
                              onMouseEnter={() => setSelectedIndex(index)}
                              className={cn(
                                'w-full group flex items-center justify-between rounded-xl p-3 transition-all duration-150 text-left border',
                                isSelected
                                  ? 'bg-blue-500/15 border-blue-500/40 text-white shadow-sm'
                                  : 'bg-transparent border-transparent hover:bg-white/5 hover:border-white/10 text-slate-200'
                              )}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div className={cn(
                                  'flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl transition-colors border',
                                  isSelected
                                    ? 'bg-blue-500 text-white border-blue-400 shadow-glow-sm'
                                    : 'bg-blue-500/10 text-blue-400 border-blue-500/15 group-hover:bg-blue-500/20 group-hover:text-blue-300'
                                )}>
                                  <Train className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="rounded-md bg-blue-500/15 border border-blue-500/25 px-1.5 py-0.5 font-mono text-[11px] font-bold text-blue-300 flex-shrink-0">
                                      {train.number}
                                    </span>
                                    <span className="font-semibold text-white text-sm truncate group-hover:text-blue-300 transition-colors">
                                      {train.name}
                                    </span>
                                  </div>
                                  {(train.origin.name || train.destination.name) && (
                                    <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-400 truncate">
                                      <span className="font-medium text-slate-300">{train.origin.name}</span>
                                      <span className="text-slate-500 font-mono text-[10px]">({train.origin.code})</span>
                                      <ArrowRight className="h-3 w-3 text-slate-500 flex-shrink-0" />
                                      <span className="font-medium text-slate-300">{train.destination.name}</span>
                                      <span className="text-slate-500 font-mono text-[10px]">({train.destination.code})</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                              <ArrowRight className={cn(
                                'h-4 w-4 flex-shrink-0 transition-all duration-200 ml-2',
                                isSelected
                                  ? 'text-blue-400 translate-x-0.5'
                                  : 'text-slate-600 group-hover:text-blue-400 group-hover:translate-x-0.5'
                              )} />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Chips */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
              <span className="text-slate-500 font-medium">Try:</span>
              {QUICK_TRAINS.map(({ num, name }) => (
                <button
                  key={num}
                  onClick={() => {
                    setInputValue(num);
                    setIsSearchOpen(true);
                    inputRef.current?.focus();
                  }}
                  className="group flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-400 hover:bg-blue-500/15 hover:border-blue-500/30 hover:text-blue-300 transition-all duration-200"
                >
                  <Train className="h-3 w-3 opacity-60 group-hover:opacity-100" />
                  {num}
                  <span className="font-sans non-mono hidden sm:inline text-slate-500 group-hover:text-blue-400/70">
                    · {name}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Recent Searches ──────────────────────────────────────────────── */}
      {recentSearches.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-display font-bold text-base text-white">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/10 border border-blue-500/20">
                <History className="h-3.5 w-3.5 text-blue-400" />
              </div>
              <span>Recent Searches</span>
            </div>
            <button
              onClick={clearRecentSearches}
              className="text-xs font-semibold text-slate-500 hover:text-rose-400 transition-colors"
            >
              Clear All
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {recentSearches.map((train, idx) => (
              <motion.div
                key={train.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
              >
                <Link
                  href={`/train/${train.number}`}
                  className="glass-card group flex items-center justify-between rounded-2xl p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-glass-hover border border-white/8 hover:border-blue-500/20"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition-colors border border-blue-500/15 flex-shrink-0">
                      <Train className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] font-bold text-blue-400 block">#{train.number}</span>
                      <h4 className="font-display font-semibold text-white text-sm truncate">{train.name}</h4>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-600 flex-shrink-0 group-hover:translate-x-0.5 group-hover:text-blue-400 transition-all" />
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* ─── Feature Grid ─────────────────────────────────────────────────── */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FEATURES.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card group relative rounded-3xl p-6 space-y-4 border border-white/8 hover:border-blue-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass-hover overflow-hidden"
          >
            {/* subtle bg glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(59,130,246,0.06)_0%,transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div
              className={cn(
                'relative h-12 w-12 rounded-2xl flex items-center justify-center bg-gradient-to-br text-white transition-transform duration-300 group-hover:scale-110',
                f.gradient,
                f.glow
              )}
            >
              <f.icon className="h-5.5 w-5.5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-white mb-1.5">{f.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
