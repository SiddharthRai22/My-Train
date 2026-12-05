'use client';

import React, { useEffect, useState, useRef } from 'react';
import { Mountains, SpinnerGap, MapPin } from '@phosphor-icons/react';
import { TerrainFeature } from '@/lib/overpass';
import { TerrainCard } from './TerrainCard';

interface TerrainPanelProps {
  trainId: string;
}

export function TerrainPanel({ trainId }: TerrainPanelProps) {
  const [features, setFeatures] = useState<TerrainFeature[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(false);
      try {
        const res = await fetch(`/api/terrain?trainId=${trainId}`);
        const json = await res.json();
        if (json.success && json.data) {
          setFeatures(json.data);
        } else {
          setError(true);
        }
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [trainId]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 font-sans text-lg font-semibold text-[#1A1A1A]">
        <Mountains size={20} weight="bold" className="text-[#E85A8A]" />
        <span>Terrain &amp; Points of Interest</span>
        <span className="ml-auto type-label text-[#6B7280]">Overpass API</span>
      </div>

      {loading && (
        <div className="surface-axel flex items-center gap-3 p-5 text-sm text-[#6B7280]">
          <SpinnerGap size={18} weight="bold" className="animate-spin text-[#E85A8A]" />
          <span>Fetching bridges, rivers &amp; terrain features along route...</span>
        </div>
      )}

      {error && !loading && (
        <div className="surface-axel p-5 text-sm text-[#6B7280]">
          Terrain data is temporarily unavailable. Try again later.
        </div>
      )}

      {!loading && !error && features.length === 0 && (
        <div className="surface-axel flex items-center gap-3 p-5 text-sm text-[#6B7280]">
          <MapPin size={18} weight="bold" />
          <span>No terrain features found along this route.</span>
        </div>
      )}

      {!loading && features.length > 0 && (
        <div
          ref={scrollRef}
          className="carousel-scroll-hide flex gap-4 overflow-x-auto pb-2"
        >
          {features.map((f, i) => (
            <TerrainCard key={`${f.type}-${f.name}-${i}`} feature={f} />
          ))}
        </div>
      )}
    </div>
  );
}
