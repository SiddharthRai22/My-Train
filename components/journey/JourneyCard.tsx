'use client';

import React from 'react';
import { Gauge, MapPin, ArrowsClockwise, ArrowRight, NavigationArrow, Clock } from '@phosphor-icons/react';
import { LiveJourney } from '@/types/train';
import { DelayBadge } from './DelayBadge';
import { ProgressRing } from './ProgressRing';
import { ETAChip } from './ETAChip';
import { formatDistance, formatTimeAgo } from '@/utils/format';
import { cn } from '@/utils/cn';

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
    <div className={cn('card-axel p-6 space-y-6', className)}>
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="rounded bg-[#F8F9FA] border border-[#E5E7EB] px-2.5 py-1 type-label text-[#1A1A1A]">
              #{journey.number}
            </span>
            <DelayBadge delayMinutes={journey.delayMinutes} />
            <span className="badge-success">
              <span className="h-2 w-2 rounded-full bg-[#1A1A1A]" />
              LIVE
            </span>
          </div>

          <h2 className="type-section-display text-2xl">{journey.name}</h2>

          <div className="flex items-center gap-1.5 text-sm text-[#6B7280] flex-wrap">
            <MapPin size={15} weight="bold" className="text-[#E85A8A]" />
            <span className="font-medium text-[#1A1A1A]">{journey.origin.name}</span>
            <span>({journey.origin.code})</span>
            <ArrowRight size={13} weight="bold" />
            <span className="font-medium text-[#1A1A1A]">{journey.destination.name}</span>
            <span>({journey.destination.code})</span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <ETAChip eta={journey.ETA} />
          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              disabled={isRefreshing}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#FFFFFF] text-[#1A1A1A] transition-colors hover:border-[#E85A8A] hover:text-[#E85A8A] disabled:opacity-50"
              title="Refresh Live Status"
              aria-label="Refresh live status"
            >
              <ArrowsClockwise size={16} weight="bold" className={cn(isRefreshing && 'animate-spin text-[#E85A8A]')} />
            </button>
          )}
        </div>
      </div>

      {/* Journey Progress Bar */}
      <div>
        <div className="flex items-center justify-between text-xs text-[#6B7280] mb-2">
          <span className="font-label font-bold text-[#1A1A1A]">{journey.origin.code}</span>
          <span className="badge-success">{completion.toFixed(0)}% COMPLETE</span>
          <span className="font-label font-bold text-[#1A1A1A]">{journey.destination.code}</span>
        </div>
        <div className="h-2 w-full rounded-full bg-[#F8F9FA] border border-[#E5E7EB] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#00D09C] transition-all duration-500"
            style={{ width: `${completion}%` }}
          />
        </div>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="surface-axel flex items-center gap-3 p-4">
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] text-[#E85A8A]">
            <NavigationArrow size={18} weight="bold" />
          </span>
          <div className="min-w-0">
            <span className="type-label text-[#6B7280] uppercase block">Current Station</span>
            <p className="font-sans text-sm font-semibold text-[#1A1A1A] truncate mt-0.5">
              {journey.currentStation?.name || journey.previousStation?.name || 'In Transit'}
            </p>
            {journey.currentStation?.platform && (
              <span className="type-label text-[#059669]">
                Platform {journey.currentStation.platform}
              </span>
            )}
          </div>
        </div>

        <div className="surface-axel flex items-center gap-3 p-4">
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] text-[#E85A8A]">
            <Gauge size={18} weight="bold" />
          </span>
          <div>
            <span className="type-label text-[#6B7280] uppercase block">Live Speed</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="font-sans text-xl font-bold text-[#1A1A1A]">{journey.speedKmh}</span>
              <span className="text-xs font-medium text-[#6B7280]">km/h</span>
            </div>
          </div>
        </div>

        <div className="surface-axel flex items-center justify-between p-4">
          <div className="min-w-0">
            <span className="type-label text-[#6B7280] uppercase block">Distance</span>
            <p className="font-sans text-sm font-bold text-[#1A1A1A] mt-0.5">
              {formatDistance(journey.distanceCoveredKm)}
              <span className="text-[#6B7280] font-normal"> / {formatDistance(journey.totalDistanceKm)}</span>
            </p>
            <span className="text-xs text-[#6B7280]">
              {formatDistance(journey.remainingDistanceKm)} left
            </span>
          </div>
          <ProgressRing progress={journey.completionPercentage} size={52} strokeWidth={5} />
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-[#6B7280] border-t border-[#E5E7EB] pt-4">
        <div className="flex items-center gap-1.5">
          <Clock size={14} weight="bold" />
          <span>Auto-refreshes every 30s</span>
        </div>
        <span>Updated {formatTimeAgo(journey.lastUpdated)}</span>
      </div>
    </div>
  );
}
