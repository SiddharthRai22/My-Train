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
  const debouncedQuery = useDebounce(inputValue, 350);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { data: searchResults, isLoading, isError } = useTrainSearch(debouncedQuery);

  // ⌘K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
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

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      const first = searchResults?.[0];
      if (first) handleSelect(first);
      else router.push(`/train/${inputValue.trim()}`);
    }
    if (e.key === 'Escape') {
      setIsSearchOpen(false);
      inputRef.current?.blur();
    }
  };

  const showDropdown = isSearchOpen && (inputValue || debouncedQuery);

  return (
    <div className="space-y-10 py-2">
      {/* ─── Hero ───────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden rounded-3xl hero-noise">
        {/* Layered gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950/60 to-slate-950 rounded-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(59,130,246,0.18)_0%,transparent_60%)] rounded-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_80%,rgba(6,182,212,0.12)_0%,transparent_60%)] rounded-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 rounded-3xl opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative z-10 px-6 py-12 sm:px-12 sm:py-16 text-center">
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
                  'flex items-center gap-3 rounded-2xl px-4 py-3.5 transition-all duration-300',
                  'bg-white/5 border backdrop-blur-xl',
                  isSearchOpen
                    ? 'border-blue-500/50 shadow-glow ring-1 ring-blue-500/20'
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

              {/* Search Dropdown */}
              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    ref={dropdownRef}
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 right-0 top-full mt-2 z-50 max-h-[360px] overflow-y-auto rounded-2xl border border-white/10 bg-slate-900/95 backdrop-blur-xl p-3 shadow-glass"
                  >
                    {/* Error state */}
                    {isError && (
                      <div className="flex items-center gap-2 py-4 text-center justify-center text-xs text-rose-400">
                        <AlertCircle className="h-4 w-4" />
                        <span>Error loading trains. Please try again.</span>
                      </div>
                    )}

                    {/* Loading skeleton */}
                    {isLoading && !searchResults && (
                      <div className="space-y-2 py-1">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="h-14 rounded-xl skeleton" />
                        ))}
                      </div>
                    )}

                    {/* No results */}
                    {!isLoading && !isError && searchResults && searchResults.length === 0 && (
                      <div className="py-6 text-center text-xs text-slate-500">
                        No trains found. Try a number like <strong className="text-slate-300">12951</strong> or name like <strong className="text-slate-300">Rajdhani</strong>.
                      </div>
                    )}

                    {/* Direct number search */}
                    {inputValue && /^\d{4,5}$/.test(inputValue.trim()) && (
                      <button
                        onClick={() => router.push(`/train/${inputValue.trim()}`)}
                        className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 mb-2 bg-blue-500/15 text-blue-400 text-xs font-bold hover:bg-blue-500/25 hover:text-blue-300 transition-all border border-blue-500/20"
                      >
                        <Train className="h-4 w-4" />
                        <span>Track train #{inputValue.trim()} live →</span>
                      </button>
                    )}

                    {/* Results */}
                    {searchResults && searchResults.length > 0 && (
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 px-1 pb-1">
                          {inputValue ? 'Matching Trains' : 'Popular Trains'}
                        </p>
                        {searchResults.map((train) => (
                          <button
                            key={train.id}
                            onClick={() => handleSelect(train)}
                            className="w-full group flex items-center justify-between rounded-xl p-3 transition-all duration-150 hover:bg-white/5 border border-transparent hover:border-blue-500/20 text-left"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition-colors border border-blue-500/10">
                                <Train className="h-4 w-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="rounded-md bg-white/8 border border-white/10 px-1.5 py-0.5 font-mono text-[11px] font-bold text-blue-300 flex-shrink-0">
                                    {train.number}
                                  </span>
                                  <span className="font-semibold text-white text-sm truncate">
                                    {train.name}
                                  </span>
                                </div>
                                {(train.origin.name || train.destination.name) && (
                                  <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-500 truncate">
                                    <span>{train.origin.name} ({train.origin.code})</span>
                                    <ArrowRight className="h-2.5 w-2.5 flex-shrink-0" />
                                    <span>{train.destination.name} ({train.destination.code})</span>
                                  </div>
                                )}
                              </div>
                            </div>
                            <ArrowRight className="h-4 w-4 text-slate-600 flex-shrink-0 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                          </button>
                        ))}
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
