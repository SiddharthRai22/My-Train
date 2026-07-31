'use client';

import React from 'react';
import { Gauge, MapPin, RefreshCw, ArrowRight, Navigation2, Clock3 } from 'lucide-react';
import { LiveJourney } from '@/types/train';
import { DelayBadge } from './DelayBadge';
import { ProgressRing } from './ProgressRing';
import { ETAChip } from './ETAChip';
import { formatDistance, formatTimeAgo } from '@/utils/format';
import { cn } from '@/utils/cn';
import { motion } from 'framer-motion';

interface JourneyCardProps {
  journey: LiveJourney;
  onRefresh?: () => void;
  isRefreshing?: boolean;
  className?: string;
}

export function JourneyCard({
  journey,
  onRefresh,
  isRefreshing,
  className,
}: JourneyCardProps) {
  const completion = Math.min(journey.completionPercentage, 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'glass-card relative overflow-hidden rounded-3xl shadow-glass border border-white/8 transition-all duration-300',
        className
      )}
    >
      {/* Top gradient accent band */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 rounded-t-3xl" />

      {/* Subtle bg glow */}
      <div className="absolute top-0 left-0 right-0 h-48 bg-[radial-gradient(ellipse_at_50%_0%,rgba(59,130,246,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="rounded-lg border border-blue-500/25 bg-blue-500/10 px-2.5 py-1 font-mono text-xs font-bold text-blue-400">
                #{journey.number}
              </span>
              <DelayBadge delayMinutes={journey.delayMinutes} />

              {/* Live indicator */}
              <div className="flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1">
                <span className="live-dot" />
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Live</span>
              </div>
            </div>

            <h2 className="mt-2.5 font-display text-xl font-bold text-white sm:text-2xl leading-tight">
              {journey.name}
            </h2>

            <div className="mt-1.5 flex items-center gap-2 text-xs font-medium text-slate-500 flex-wrap">
              <MapPin className="h-3 w-3 text-slate-600" />
              <span>{journey.origin.name}</span>
              <span className="text-slate-600">({journey.origin.code})</span>
              <ArrowRight className="h-3 w-3 text-slate-600" />
              <span>{journey.destination.name}</span>
              <span className="text-slate-600">({journey.destination.code})</span>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <ETAChip eta={journey.ETA} />
            {onRefresh && (
              <button
                onClick={onRefresh}
                disabled={isRefreshing}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-400 transition-all hover:bg-blue-500/10 hover:border-blue-500/20 hover:text-blue-400 disabled:opacity-50"
                title="Refresh Live Status"
              >
                <RefreshCw className={cn('h-4 w-4', isRefreshing && 'animate-spin text-blue-400')} />
              </button>
            )}
          </div>
        </div>

        {/* Journey Progress Bar */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2">
            <span className="truncate max-w-[40%]">{journey.origin.code}</span>
            <span className="font-mono font-bold text-blue-400">{completion.toFixed(0)}% complete</span>
            <span className="truncate max-w-[40%] text-right">{journey.destination.code}</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/8 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completion}%` }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 shadow-[0_0_8px_rgba(59,130,246,0.6)]"
            />
          </div>
        </div>

        {/* Stat Cards Grid */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {/* Current Station */}
          <div className="flex items-center gap-3 rounded-2xl border border-white/6 bg-white/4 p-4 hover:border-emerald-500/20 transition-colors">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/15">
              <Navigation2 className="h-4.5 w-4.5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Current Station
              </span>
              <p className="font-semibold text-white text-sm truncate mt-0.5">
                {journey.currentStation?.name || journey.previousStation?.name || 'In Transit'}
              </p>
              {journey.currentStation?.platform && (
                <span className="text-[11px] text-emerald-400/80 font-mono">
                  Platform {journey.currentStation.platform}
                </span>
              )}
            </div>
          </div>

          {/* Speed */}
          <div className="flex items-center gap-3 rounded-2xl border border-white/6 bg-white/4 p-4 hover:border-blue-500/20 transition-colors">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/15">
              <Gauge className="h-4.5 w-4.5 animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Live Speed
              </span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="font-mono text-xl font-bold text-white">
                  {journey.speedKmh}
                </span>
                <span className="text-xs font-semibold text-slate-500">km/h</span>
              </div>
            </div>
          </div>

          {/* Distance Progress */}
          <div className="flex items-center justify-between rounded-2xl border border-white/6 bg-white/4 p-4 hover:border-cyan-500/20 transition-colors">
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Distance
              </span>
              <p className="font-mono text-sm font-bold text-white mt-0.5">
                {formatDistance(journey.distanceCoveredKm)}
                <span className="text-slate-500 font-normal"> / {formatDistance(journey.totalDistanceKm)}</span>
              </p>
              <span className="text-[11px] text-slate-500">
                {formatDistance(journey.remainingDistanceKm)} left
              </span>
            </div>
            <ProgressRing progress={journey.completionPercentage} size={52} strokeWidth={5} />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between text-[11px] text-slate-600 border-t border-white/6 pt-4">
          <div className="flex items-center gap-1.5">
            <Clock3 className="h-3 w-3" />
            <span>Auto-refreshes every 30s</span>
          </div>
          <span>Updated {formatTimeAgo(journey.lastUpdated)}</span>
        </div>
      </div>
    </motion.div>
  );
}
