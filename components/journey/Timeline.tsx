'use client';

import React, { useRef, useEffect, useCallback, useState, memo } from 'react';
import { MapPin } from '@phosphor-icons/react';
import { Station } from '@/types/train';
import { formatDelay } from '@/utils/format';
import { cn } from '@/utils/cn';
import { Virtuoso, VirtuosoHandle, ItemContent } from 'react-virtuoso';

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

function getStationState(station: Station, currentStationCode?: string) {
  const isCurrent = station.status === 'current' || station.code === currentStationCode;
  const isPassed = !isCurrent && station.status === 'passed';
  const isUpcoming = !isCurrent && !isPassed;
  return { isCurrent, isPassed, isUpcoming };
}

const StationRow = memo(function StationRow({
  station,
  index,
  total,
  currentStationCode,
}: StationRowProps) {
  const { isCurrent, isPassed, isUpcoming } = getStationState(station, currentStationCode);
  const isFirst = index === 0;
  const isLast = index === total - 1;
  const delayInfo = formatDelay(station.delayMinutes);

  const lineTop = isPassed || isCurrent ? 'bg-[#00D09C]' : 'bg-[#E5E7EB]';
  const lineBottom = isPassed ? 'bg-[#00D09C]' : isCurrent ? 'bg-[#E85A8A]/40' : 'bg-[#E5E7EB]';

  return (
    <div
      className={cn(
        'relative flex gap-4 px-5 transition-colors duration-150',
        isCurrent ? 'bg-[#F8F9FA]' : 'hover:bg-[#F8F9FA]/60'
      )}
    >
      {/* Left: Timeline Column */}
      <div className="flex flex-col items-center w-7 flex-shrink-0">
        <div
          className={cn(
            'w-0.5 flex-none',
            isFirst ? 'h-4 bg-transparent' : 'h-5',
            !isFirst && lineTop
          )}
        />

        <div className="relative flex-shrink-0 flex items-center justify-center">
          {isPassed && (
            <div className="h-6 w-6 rounded-full bg-[#00D09C] flex items-center justify-center">
              <svg className="h-3.5 w-3.5 text-[#1A1A1A]" viewBox="0 0 12 12" fill="none">
                <path
                  d="M2 6l3 3 5-5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}

          {isCurrent && (
            <div className="relative flex items-center justify-center">
              <span className="absolute h-10 w-10 rounded-full bg-[#E85A8A]/20 animate-ping" />
              <div className="relative h-6 w-6 rounded-full bg-[#E85A8A] flex items-center justify-center">
                <div className="h-2 w-2 rounded-full bg-white" />
              </div>
            </div>
          )}

          {isUpcoming && (
            <div className="h-6 w-6 rounded-full border-2 border-[#E5E7EB] bg-[#FFFFFF]" />
          )}
        </div>

        <div
          className={cn(
            'w-0.5 flex-1',
            isLast ? 'bg-transparent' : lineBottom,
            !isLast && 'min-h-[32px]'
          )}
        />
      </div>

      {/* Right: Station Details */}
      <div className={cn('flex-1 min-w-0 py-4', !isLast && 'border-b border-[#E5E7EB]')}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span
                className={cn(
                  'font-sans font-semibold leading-snug',
                  isCurrent
                    ? 'text-[#1A1A1A] text-base'
                    : isPassed
                    ? 'text-[#1A1A1A] text-sm'
                    : 'text-[#6B7280] text-sm'
                )}
              >
                {station.name}
              </span>

              <span className="rounded border border-[#E5E7EB] bg-[#F8F9FA] px-1.5 py-0.5 type-label text-[#6B7280]">
                {station.code}
              </span>

              {isCurrent && (
                <span className="rounded bg-[#E85A8A] px-2 py-0.5 type-label text-white uppercase">
                  CURRENT
                </span>
              )}

              {station.platform && (
                <span className="rounded border border-[#E5E7EB] bg-[#FFFFFF] px-1.5 py-0.5 type-label text-[#1A1A1A]">
                  PF {station.platform}
                </span>
              )}
            </div>

            <div className="mt-1 type-label text-[#6B7280] font-normal">
              {station.distanceKm} km
            </div>
          </div>

          <div className="text-right flex-shrink-0">
            <div
              className={cn(
                'font-sans text-sm font-bold',
                isCurrent ? 'text-[#1A1A1A]' : isPassed ? 'text-[#1A1A1A]' : 'text-[#6B7280]'
              )}
            >
              {station.actualArrival || station.scheduledArrival}
            </div>

            <div className="mt-0.5">
              {station.delayMinutes > 0 ? (
                <span className={cn('type-label', delayInfo.color)}>
                  +{station.delayMinutes}m
                </span>
              ) : isPassed || isCurrent ? (
                <span className="rounded bg-[#00D09C] px-1.5 py-0.5 type-label text-[#1A1A1A]">
                  On Time
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export function Timeline({
  stations,
  currentStationCode,
  className,
}: TimelineProps) {
  const virtuosoRef = useRef<VirtuosoHandle>(null);
  const scrolledToIndex = useRef<number>(-1);
  const [showAllStations, setShowAllStations] = useState(false);

  const displayedStations = showAllStations
    ? stations
    : stations.filter((s, i) => {
        const isHalt = (s as any).isHalt;
        if (isHalt === undefined) return true;
        return isHalt === true || i === 0 || i === stations.length - 1 || s.status === 'current';
      });

  const currentIndex = displayedStations.findIndex(
    (s) => s.status === 'current' || s.code === currentStationCode
  );

  const lastPassedIndex = (() => {
    let last = -1;
    for (let i = 0; i < displayedStations.length; i++) {
      if (displayedStations[i].status === 'passed') last = i;
    }
    return last;
  })();

  const targetIndex =
    currentIndex >= 0 ? currentIndex : lastPassedIndex >= 0 ? lastPassedIndex : 0;

  const passedCount = stations.filter((s) => s.status === 'passed').length;
  const upcomingCount = stations.filter((s) => s.status === 'upcoming').length;

  useEffect(() => {
    if (displayedStations.length === 0) return;
    if (scrolledToIndex.current === targetIndex) return;

    const timer = setTimeout(() => {
      if (!virtuosoRef.current) return;
      scrolledToIndex.current = targetIndex;
      virtuosoRef.current.scrollToIndex({
        index: targetIndex,
        align: 'center',
        behavior: 'auto',
      });
    }, 100);
    return () => clearTimeout(timer);
  }, [targetIndex, displayedStations.length]);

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

  const handleJumpToCurrent = useCallback(() => {
    scrolledToIndex.current = -1;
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
    <div className={cn('card-axel overflow-hidden flex flex-col h-[580px]', className)}>
      {/* Header */}
      <div className="flex-shrink-0 border-b border-[#E5E7EB] bg-[#F8F9FA] px-5 py-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="live-dot" />
            <h3 className="font-sans text-base font-semibold text-[#1A1A1A]">
              Station Route Timeline
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setShowAllStations((v) => !v);
                scrolledToIndex.current = -1;
              }}
              className={cn(
                'rounded-full px-3 py-1 type-label border transition-colors',
                showAllStations
                  ? 'bg-[#FFFFFF] border-[#E5E7EB] text-[#6B7280] hover:text-[#1A1A1A]'
                  : 'bg-[#00D09C] border-[#00D09C] text-[#1A1A1A]'
              )}
            >
              {showAllStations ? 'All Stops' : 'Halts Only'}
            </button>
            <span className="rounded-full border border-[#E5E7EB] bg-[#FFFFFF] px-2.5 py-1 type-label text-[#1A1A1A]">
              {displayedStations.length}
              {!showAllStations && stations.length !== displayedStations.length && (
                <span className="text-[#6B7280]">/{stations.length}</span>
              )}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-[#6B7280] flex-wrap">
          <span className="font-semibold text-[#059669]">{passedCount} passed</span>
          <span>·</span>
          {currentIndex >= 0 && (
            <>
              <span className="font-semibold text-[#E85A8A] truncate max-w-[140px]">
                At {stations[currentIndex]?.name}
              </span>
              <span>·</span>
            </>
          )}
          <span className="inline-flex items-center gap-1">
            <MapPin size={12} weight="bold" />
            <span>{upcomingCount} ahead</span>
          </span>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 min-h-0 relative bg-[#FFFFFF]">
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
            Scroller: React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
              ({ style, ...props }, ref) => (
                <div {...props} ref={ref} style={style} className="timeline-scroll-hide" />
              )
            ),
          }}
        />
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 border-t border-[#E5E7EB] bg-[#F8F9FA] px-5 py-3 flex items-center justify-between">
        <span className="text-xs text-[#6B7280]">Scroll to explore stops</span>
        {targetIndex > 0 && (
          <button
            type="button"
            onClick={handleJumpToCurrent}
            className="font-sans text-xs font-semibold text-[#E85A8A] hover:text-[#D64A7A] transition-colors"
          >
            Jump to current
          </button>
        )}
      </div>
    </div>
  );
}
