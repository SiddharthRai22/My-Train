import React from 'react';
import { TerrainFeature } from '@/lib/overpass';

interface TerrainCardProps {
  feature: TerrainFeature;
}

const TYPE_CONFIG = {
  bridge: { emoji: '🌉', label: 'Bridge' },
  tunnel: { emoji: '🚇', label: 'Tunnel' },
  river: { emoji: '🌊', label: 'River' },
  mountain: { emoji: '⛰️', label: 'Peak' },
  tourist: { emoji: '🏛️', label: 'Attraction' },
  city: { emoji: '🏙️', label: 'City' },
};

export function TerrainCard({ feature }: TerrainCardProps) {
  const cfg = TYPE_CONFIG[feature.type] || TYPE_CONFIG.tourist;

  return (
    <div className="card-axel flex-shrink-0 w-44 p-5 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-2xl">{cfg.emoji}</span>
        <span className="badge-success">{cfg.label}</span>
      </div>
      <div>
        <p className="font-sans text-sm font-semibold text-[#1A1A1A] leading-snug line-clamp-2">
          {feature.name}
        </p>
        {feature.distanceKm !== undefined && (
          <p className="text-xs text-[#6B7280] mt-1">
            ~{feature.distanceKm} km from origin
          </p>
        )}
      </div>
    </div>
  );
}
