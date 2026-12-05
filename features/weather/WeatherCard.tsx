import React from 'react';
import { Cloud, Sun, CloudRain, Wind, Drop } from '@phosphor-icons/react/dist/ssr';
import { WeatherData } from '@/lib/openweather';
import { cn } from '@/utils/cn';

interface WeatherCardProps {
  label: string;
  weather: WeatherData;
  className?: string;
}

export function WeatherCard({ label, weather, className }: WeatherCardProps) {
  const isRain = weather.condition.toLowerCase().includes('rain');
  const isSun = weather.condition.toLowerCase().includes('clear');

  return (
    <div className={cn('card-axel p-6 space-y-4', className)}>
      <div className="flex items-center justify-between">
        <span className="badge-success">{label}</span>
        {isSun ? (
          <Sun size={22} weight="bold" className="text-[#E85A8A]" />
        ) : isRain ? (
          <CloudRain size={22} weight="bold" className="text-[#1A1A1A]" />
        ) : (
          <Cloud size={22} weight="bold" className="text-[#6B7280]" />
        )}
      </div>

      <div>
        <h4 className="font-sans text-base font-semibold text-[#1A1A1A]">
          {weather.stationName || 'Station'} ({weather.stationCode || '---'})
        </h4>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-sans text-3xl font-bold text-[#1A1A1A]">
            {weather.tempC}°C
          </span>
          <span className="text-xs text-[#6B7280]">Feels like {weather.feelsLikeC}°C</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#E5E7EB] text-xs font-medium text-[#6B7280]">
        <div className="flex items-center gap-1.5">
          <Wind size={15} weight="bold" className="text-[#1A1A1A]" />
          <span>{weather.windSpeedKmh} km/h wind</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Drop size={15} weight="bold" className="text-[#E85A8A]" />
          <span>{weather.humidity}% humidity</span>
        </div>
      </div>
    </div>
  );
}
