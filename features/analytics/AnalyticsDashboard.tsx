'use client';

import React, { useEffect, useState } from 'react';
import { ChartBar, TrendUp, Path, Clock } from '@phosphor-icons/react';
import { LiveJourney } from '@/types/train';
import { AnalyticsResponse } from '@/app/api/analytics/[id]/route';
import { ElevationProfile } from './ElevationProfile';
import { formatDelay } from '@/utils/format';
import { cn } from '@/utils/cn';

interface AnalyticsDashboardProps {
  journey: LiveJourney;
}

export function AnalyticsDashboard({ journey }: AnalyticsDashboardProps) {
  const [analytics, setAnalytics] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`/api/analytics/${journey.trainId}`);
        const json = await res.json();
        if (json.data) setAnalytics(json.data);
      } catch (e) {
        console.warn('Failed to load analytics', e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [journey.trainId]);

  const delayInfo = formatDelay(journey.delayMinutes);

  if (loading || !analytics) {
    return (
      <div className="card-axel p-6 text-sm text-[#6B7280] text-center">
        Computing journey analytics and elevation profile...
      </div>
    );
  }

  const delayData = analytics.delayHistory.filter((d) => d.delayMinutes >= 0);
  const maxDelay = Math.max(...delayData.map((d) => d.delayMinutes), 1);

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { icon: Path, label: 'Total Distance', value: `${analytics.totalDistanceKm.toLocaleString()} km` },
          { icon: TrendUp, label: 'Highest Point', value: `${analytics.highestElevationM.toLocaleString()} m` },
          { icon: ChartBar, label: 'Covered', value: `${analytics.distanceCoveredKm.toLocaleString()} km` },
          { icon: Clock, label: 'Delay', value: `${journey.delayMinutes} min` },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="surface-axel p-4 space-y-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] text-[#E85A8A]">
              <Icon size={18} weight="bold" />
            </span>
            <p className="type-label text-[#6B7280] uppercase">{label}</p>
            <p className="font-sans text-xl font-bold text-[#1A1A1A]">{value}</p>
          </div>
        ))}
      </div>

      {/* Elevation Profile */}
      <ElevationProfile
        data={analytics.elevationProfile}
        highestElevationM={analytics.highestElevationM}
      />

      {/* Delay Bar Chart */}
      <div className="card-axel overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#F8F9FA] px-6 py-4">
          <h3 className="font-sans text-base font-semibold text-[#1A1A1A] flex items-center gap-2">
            <ChartBar size={18} weight="bold" className="text-[#E85A8A]" />
            <span>Per-Station Delay History</span>
          </h3>
          <span className={cn('rounded px-2 py-1 type-label border', delayInfo.badgeBg)}>
            {delayInfo.text}
          </span>
        </div>

        <div className="p-6 space-y-3">
          {delayData.length > 0 ? (
            delayData.slice(0, 12).map((d, i) => {
              const widthPct = maxDelay > 0 ? Math.round((d.delayMinutes / maxDelay) * 100) : 0;
              const barColor =
                d.delayMinutes === 0
                  ? 'bg-[#00D09C]'
                  : d.delayMinutes < 15
                  ? 'bg-amber-400'
                  : 'bg-[#E85A8A]';

              return (
                <div key={i} className="flex items-center gap-3">
                  <span className="w-16 truncate type-label text-[#6B7280] text-right flex-shrink-0">
                    {d.stationCode}
                  </span>
                  <div className="flex-1 h-3 rounded-full bg-[#F8F9FA] border border-[#E5E7EB] overflow-hidden">
                    <div
                      className={cn('h-full rounded-full transition-all duration-500', barColor)}
                      style={{ width: `${Math.max(widthPct, d.delayMinutes === 0 ? 6 : 8)}%` }}
                    />
                  </div>
                  <span className="w-16 text-xs font-semibold text-right flex-shrink-0 text-[#1A1A1A]">
                    {d.delayMinutes > 0 ? `+${d.delayMinutes}m` : 'On Time'}
                  </span>
                </div>
              );
            })
          ) : (
            <p className="text-sm text-[#6B7280]">No delay history available.</p>
          )}
        </div>
      </div>
    </div>
  );
}
