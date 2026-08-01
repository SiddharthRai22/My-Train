'use client';

import React, {
  useRef,
  useEffect,
  useCallback,
  useState,
  memo,
} from 'react';
import { MapPin } from 'lucide-react';
import { Station } from '@/types/train';
import { formatDelay } from '@/utils/format';
import { cn } from '@/utils/cn';
import { motion, AnimatePresence } from 'framer-motion';
import { Virtuoso, VirtuosoHandle, ItemContent } from 'react-virtuoso';

// ─── Types ───────────────────────────────────────────────────────────────────

interface TimelineProps {
  stations: Station[];
  currentStationCode?: string;
  className?: string;
}

interface StationRowProps {
  station: Station;
  index: number;
  total: number;
  currentStationCode?: string;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getStationState(station: Station, currentStationCode?: string) {
  const isCurrent =
    station.status === 'current' || station.code === currentStationCode;
  const isPassed = !isCurrent && station.status === 'passed';
  const isUpcoming = !isCurrent && !isPassed;
  return { isCurrent, isPassed, isUpcoming };
}

// ─── Station Row ─────────────────────────────────────────────────────────────

const StationRow = memo(function StationRow({
  station,
  index,
  total,
  currentStationCode,
}: StationRowProps) {
  const { isCurrent, isPassed, isUpcoming } = getStationState(
    station,
    currentStationCode
  );
  const isFirst = index === 0;
  const isLast = index === total - 1;
  const delayInfo = formatDelay(station.delayMinutes);

  // Line color segments
  const lineTop = isPassed || isCurrent ? 'bg-emerald-500/60' : 'bg-white/10';
  const lineBottom = isPassed
    ? 'bg-emerald-500/60'
    : isCurrent
    ? 'bg-blue-500/25'
    : 'bg-white/10';

  return (
    <motion.div
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.25,
        delay: Math.min(index * 0.015, 0.5),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        'relative flex gap-4 transition-colors duration-200',
        isCurrent
          ? 'bg-blue-500/6 border-x border-blue-500/10'
          : 'hover:bg-white/2'
      )}
    >
      {/* ── Left: Timeline column ── */}
      <div className="flex flex-col items-center w-8 flex-shrink-0">
        {/* Top connector line */}
        <div
          className={cn(
            'w-px flex-none transition-colors duration-300',
            isFirst ? 'h-4 bg-transparent' : 'h-5',
            !isFirst && lineTop
          )}
        />

        {/* Dot */}
        <div className="relative flex-shrink-0 flex items-center justify-center">
          {isPassed && (
            <div className="h-7 w-7 rounded-full border-2 border-emerald-500/80 bg-emerald-500/10 flex items-center justify-center shadow-glow-emerald/30">
              <svg
                className="h-3.5 w-3.5 text-emerald-400"
                viewBox="0 0 12 12"
                fill="none"
              >
                <path
                  d="M2 6l3 3 5-5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}

          {isCurrent && (
            <div className="relative flex items-center justify-center">
              {/* Outer ping ring */}
              <span className="absolute h-12 w-12 rounded-full bg-blue-400/10 animate-ping" />
              {/* Middle ring */}
              <span className="absolute h-8 w-8 rounded-full border border-blue-500/30" />
              {/* Inner solid dot */}
              <div className="relative h-7 w-7 rounded-full bg-blue-500 flex items-center justify-center shadow-[0_0_18px_rgba(59,130,246,0.85)]">
                <div className="h-2.5 w-2.5 rounded-full bg-white" />
              </div>
            </div>
          )}

          {isUpcoming && (
            <div className="h-7 w-7 rounded-full border-2 border-white/15 bg-transparent" />
          )}
        </div>

        {/* Bottom connector line */}
        <div
          className={cn(
            'w-px flex-1 transition-colors duration-300',
            isLast ? 'bg-transparent' : lineBottom,
            !isLast && 'min-h-[32px]'
          )}
        />
      </div>

      {/* ── Right: Station content ── */}
      <div
        className={cn(
          'flex-1 min-w-0 py-4 pr-5',
          !isLast && 'border-b border-white/4'
        )}
      >
        <div className="flex items-start justify-between gap-2">
          {/* Left: Name, badges, distance */}
          <div className="min-w-0 flex-1">
            {/* Name row */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span
                className={cn(
                  'font-display font-semibold leading-snug',
                  isCurrent
                    ? 'text-white text-[15px]'
                    : isPassed
                    ? 'text-slate-300 text-sm'
                    : 'text-slate-500 text-sm'
                )}
              >
                {station.name}
              </span>

              {/* Station code chip */}
              <span
                className={cn(
                  'px-1.5 py-0.5 rounded font-mono text-[10px] flex-shrink-0',
                  isCurrent
                    ? 'bg-blue-500/15 border border-blue-500/25 text-blue-300'
                    : isPassed
                    ? 'bg-white/8 border border-white/8 text-slate-500'
                    : 'bg-white/4 border border-white/6 text-slate-600'
                )}
              >
                {station.code}
              </span>

              {/* LIVE badge */}
              {isCurrent && (
                <AnimatePresence>
                  <motion.span
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-[9px] font-bold text-blue-300 uppercase tracking-widest"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
                    LIVE
                  </motion.span>
                </AnimatePresence>
              )}

              {/* Platform chip */}
              {station.platform && (
                <span
                  className={cn(
                    'px-1.5 py-0.5 rounded font-mono text-[10px] flex-shrink-0',
                    isCurrent
                      ? 'bg-white/8 border border-white/10 text-slate-400'
                      : 'bg-white/4 border border-white/6 text-slate-600'
                  )}
                >
                  PF {station.platform}
                </span>
              )}
            </div>

            {/* Distance */}
            <div className="mt-1 text-[11px] text-slate-600 font-mono">
              {station.distanceKm} km
            </div>
          </div>

          {/* Right: Time + Delay */}
          <div className="text-right flex-shrink-0">
            <div
              className={cn(
                'font-mono font-bold',
                isCurrent
                  ? 'text-white text-sm'
                  : isPassed
                  ? 'text-slate-400 text-sm'
                  : 'text-slate-600 text-sm'
              )}
            >
              {station.actualArrival || station.scheduledArrival}
            </div>

            <div className="mt-0.5">
              {station.delayMinutes > 0 ? (
                <span
                  className={cn(
                    'font-mono text-[11px] font-bold',
                    delayInfo.color
                  )}
                >
                  +{station.delayMinutes}m
                </span>
              ) : isPassed || isCurrent ? (
                <span className="text-[11px] text-emerald-400 font-semibold">
                  On time
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
});

// ─── Main Timeline ────────────────────────────────────────────────────────────

export function Timeline({
  stations,
  currentStationCode,
  className,
}: TimelineProps) {
  const virtuosoRef = useRef<VirtuosoHandle>(null);
  // Track the last index we successfully auto-scrolled to (-1 = never)
  const scrolledToIndex = useRef<number>(-1);
  // Toggle: show only halting stations (default) vs all stations
  const [showAllStations, setShowAllStations] = useState(false);

  // Filter to only halting stations unless showAllStations is on
  // A station is a halt if it has isHalt===true, or if it's the origin/destination
  const displayedStations = showAllStations
    ? stations
    : stations.filter((s, i) => {
        const isHalt = (s as any).isHalt;
        // If the API didn't send isHalt info, fallback: show all (no false negatives)
        if (isHalt === undefined) return true;
        // Always show current/first/last even if not marked as halt
        return isHalt === true || i === 0 || i === stations.length - 1 || s.status === 'current';
      });

  // Find the current station index (explicit current status OR matching code)
  const currentIndex = displayedStations.findIndex(
    (s) => s.status === 'current' || s.code === currentStationCode
  );

  // Fallback: if no explicit current station, use the LAST passed station
  // (train is between stations — show from where it just departed)
  const lastPassedIndex = (() => {
    let last = -1;
    for (let i = 0; i < displayedStations.length; i++) {
      if (displayedStations[i].status === 'passed') last = i;
    }
    return last;
  })();

  // Best scroll target: explicit current > last passed > first station
  const targetIndex = currentIndex >= 0
    ? currentIndex
    : lastPassedIndex >= 0
    ? lastPassedIndex
    : 0;

  // Counts for header display
  const passedCount = stations.filter((s) => s.status === 'passed').length;
  const upcomingCount = stations.filter((s) => s.status === 'upcoming').length;

  // Auto-scroll whenever we have stations and the target changes
  useEffect(() => {
    if (displayedStations.length === 0) return;
    // Already scrolled to this exact index — skip
    if (scrolledToIndex.current === targetIndex) return;

    const timer = setTimeout(() => {
      if (!virtuosoRef.current) return;
      scrolledToIndex.current = targetIndex;
      virtuosoRef.current.scrollToIndex({
        index: targetIndex,
        align: 'center',
        behavior: 'auto', // instant — no visible sweep through hundreds of items
      });
    }, 100); // short delay so Virtuoso has initialised
    return () => clearTimeout(timer);
  }, [targetIndex, displayedStations.length]);

  // Row renderer — memoized
  const renderItem: ItemContent<Station, unknown> = useCallback(
    (index) => (
      <StationRow
        station={displayedStations[index]}
        index={index}
        total={displayedStations.length}
        currentStationCode={currentStationCode}
      />
    ),
    [displayedStations, currentStationCode]
  );

  // "Jump to current" handler
  const handleJumpToCurrent = useCallback(() => {
    scrolledToIndex.current = -1; // allow re-scroll
    virtuosoRef.current?.scrollToIndex({
      index: targetIndex,
      align: 'center',
      behavior: 'smooth',
    });
    setTimeout(() => {
      scrolledToIndex.current = targetIndex;
    }, 700);
  }, [targetIndex]);

  return (
    <div
      className={cn(
        'glass-card rounded-3xl border border-white/8 shadow-glass overflow-hidden',
        'flex flex-col',
        'h-[580px]',   // fixed card height
        className
      )}
    >
      {/* ── Sticky Header ── */}
      <div className="flex-shrink-0 border-b border-white/6 px-5 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="relative flex items-center justify-center h-2 w-2">
              <span className="absolute h-4 w-4 rounded-full bg-blue-500/20 animate-ping" />
              <span className="h-2 w-2 rounded-full bg-blue-400" />
            </div>
            <h3 className="font-display font-bold text-base text-white">
              Station Route Timeline
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {/* Halts toggle */}
            <button
              onClick={() => {
                setShowAllStations((v) => !v);
                scrolledToIndex.current = -1; // re-center after toggle
              }}
              className={cn(
                'flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold transition-all border',
                showAllStations
                  ? 'bg-white/8 border-white/15 text-slate-400 hover:bg-white/12'
                  : 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400 hover:bg-emerald-500/20'
              )}
            >
              <span className={cn('h-1.5 w-1.5 rounded-full', showAllStations ? 'bg-slate-500' : 'bg-emerald-400')} />
              {showAllStations ? 'All Stops' : 'Halts Only'}
            </button>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-mono font-semibold text-slate-400">
              {displayedStations.length}{!showAllStations && stations.length !== displayedStations.length && <span className="text-slate-600">/{stations.length}</span>}
            </span>
          </div>
        </div>

        {/* Sub-stats row */}
        <div className="mt-2.5 flex items-center gap-3 text-[11px]">
          <div className="flex items-center gap-1.5 text-emerald-400">
            <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none">
              <path
                d="M2 6l3 3 5-5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-mono font-semibold">{passedCount}</span>
            <span className="text-slate-600">passed</span>
          </div>
          <div className="h-1 w-1 rounded-full bg-white/10" />
          {currentIndex >= 0 && (
            <>
              <div className="flex items-center gap-1.5 text-blue-400">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
                <span className="text-slate-400">at</span>
                <span className="font-mono font-semibold text-blue-300 truncate max-w-[100px]">
                  {stations[currentIndex]?.name}
                </span>
              </div>
              <div className="h-1 w-1 rounded-full bg-white/10" />
            </>
          )}
          <div className="flex items-center gap-1.5 text-slate-500">
            <MapPin className="h-3 w-3" />
            <span className="font-mono font-semibold">{upcomingCount}</span>
            <span>ahead</span>
          </div>
        </div>

        {/* Scroll hint — only shown briefly */}
        {stations.length > 8 && (
          <div className="mt-2 flex items-center gap-1.5 text-[10px] text-slate-600">
            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M19 12l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Scroll to explore · auto-centered on current station</span>
          </div>
        )}
      </div>

      {/* ── Scrollable Timeline Body ── */}
      <div className="flex-1 min-h-0 relative">
        {/* Top fade gradient */}
        <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-slate-950/60 to-transparent z-10 pointer-events-none rounded-none" />
        {/* Bottom fade gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-slate-950/60 to-transparent z-10 pointer-events-none" />

        <Virtuoso
          ref={virtuosoRef}
          totalCount={displayedStations.length}
          itemContent={renderItem}
          style={{ height: '100%' }}
          overscan={8}
          increaseViewportBy={{ top: 600, bottom: 600 }}
          className="timeline-scroll-hide"
          initialTopMostItemIndex={targetIndex}
          components={{
            // Custom scroller with hidden scrollbar
            Scroller: React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ style, ...props }, ref) => (
              <div
                {...props}
                ref={ref}
                style={style}
                className="timeline-scroll-hide"
              />
            )),
          }}
        />
      </div>

      {/* ── Footer ── */}
      <div className="flex-shrink-0 border-t border-white/6 px-5 py-2.5 flex items-center justify-between">
        <span className="text-[10px] text-slate-600">
          Scroll up for previous · down for upcoming
        </span>
        {targetIndex > 0 && (
          <button
            onClick={handleJumpToCurrent}
            className="text-[10px] font-semibold text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
            Jump to current
          </button>
        )}
      </div>
    </div>
  );
}
