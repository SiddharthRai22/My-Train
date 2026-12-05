'use client';

import React from 'react';
import { Mountains, TrendUp } from '@phosphor-icons/react';
import { ElevationPoint } from '@/lib/opentopography';

interface ElevationProfileProps {
  data: ElevationPoint[];
  highestElevationM: number;
}

export function ElevationProfile({ data, highestElevationM }: ElevationProfileProps) {
  if (!data || data.length === 0) return null;

  const maxElev = Math.max(...data.map((d) => d.elevationM), 100);
  const minElev = Math.min(...data.map((d) => d.elevationM), 0);
  const range = maxElev - minElev || 1;

  const svgWidth = 600;
  const svgHeight = 160;
  const pointsString = data
    .map((d, i) => {
      const x = (i / (data.length - 1)) * svgWidth;
      const y = svgHeight - ((d.elevationM - minElev) / range) * (svgHeight - 40) - 20;
      return `${x},${y}`;
    })
    .join(' ');

  const areaPath = `M 0,${svgHeight} L ${pointsString} L ${svgWidth},${svgHeight} Z`;

  return (
    <div className="card-axel p-6 space-y-4">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 font-sans text-lg font-semibold text-[#1A1A1A]">
          <Mountains size={20} weight="bold" className="text-[#E85A8A]" />
          <span>Route Elevation Profile</span>
        </div>
        <div className="badge-success">
          <TrendUp size={13} weight="bold" />
          <span>Peak: {highestElevationM}m</span>
        </div>
      </div>

      <div className="relative h-44 w-full pt-4">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="h-full w-full overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="elevationGradLight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00D09C" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#00D09C" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          <path d={areaPath} fill="url(#elevationGradLight)" />

          <polyline
            fill="none"
            stroke="#00D09C"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={pointsString}
          />
        </svg>
      </div>

      <div className="flex justify-between type-label text-[#6B7280]">
        <span>0 km (Origin)</span>
        <span>{data[data.length - 1]?.distanceKm} km (Destination)</span>
      </div>
    </div>
  );
}
