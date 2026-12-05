'use client';

import React from 'react';
import { Gauge, TrendUp, Clock } from '@phosphor-icons/react';
import { LiveJourney } from '@/types/train';
import { cn } from '@/utils/cn';

interface MobileJourneySummaryProps {
  journey: LiveJourney;
}

export function MobileJourneySummary({ journey }: MobileJourneySummaryProps) {
  const progress = Math.min(journey.completionPercentage, 100);
  const delayPositive = journey.delayMinutes > 0;

  return (
    <div className="md:hidden card-axel p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="type-label text-[#6B7280] uppercase">Live Journey</p>
          <h2 className="font-sans text-sm font-bold text-[#1A1A1A] truncate mt-0.5">{journey.name}</h2>
        </div>
        <span
          className={cn(
            'flex-shrink-0 rounded px-2 py-1 type-label',
            delayPositive
              ? 'bg-amber-100 text-amber-900 border border-amber-200'
              : 'bg-[#00D09C] text-[#1A1A1A]'
          )}
        >
          {delayPositive ? `+${journey.delayMinutes}m late` : 'On Time'}
        </span>
      </div>

      <div>
        <div className="flex items-center justify-between text-xs text-[#6B7280] mb-1">
          <span className="font-label font-bold text-[#1A1A1A]">{journey.origin.code}</span>
          <span className="font-label font-bold text-[#1A1A1A]">{progress.toFixed(0)}%</span>
          <span className="font-label font-bold text-[#1A1A1A]">{journey.destination.code}</span>
        </div>
        <div className="h-2 w-full rounded-full bg-[#F8F9FA] border border-[#E5E7EB] overflow-hidden">
          <div className="h-full rounded-full bg-[#00D09C]" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E5E7EB]">
        {[
          { icon: Gauge, value: `${journey.speedKmh} km/h`, label: 'Speed' },
          { icon: TrendUp, value: `${journey.distanceCoveredKm} km`, label: 'Covered' },
          { icon: Clock, value: journey.ETA, label: 'ETA' },
        ].map(({ icon: Icon, value, label }) => (
          <div key={label} className="flex items-center gap-1.5 min-w-0">
            <Icon size={15} weight="bold" className="text-[#E85A8A] flex-shrink-0" />
            <div className="min-w-0">
              <p className="font-sans text-xs font-bold text-[#1A1A1A] truncate">{value}</p>
              <p className="font-label text-[10px] text-[#6B7280]">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
