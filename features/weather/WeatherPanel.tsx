'use client';

import React, { useEffect, useState } from 'react';
import { CloudSun } from '@phosphor-icons/react';
import { LiveJourney } from '@/types/train';
import { WeatherCard } from './WeatherCard';
import { WeatherData } from '@/lib/openweather';

interface WeatherPanelProps {
  journey: LiveJourney;
}

export function WeatherPanel({ journey }: WeatherPanelProps) {
  const [weatherData, setWeatherData] = useState<{
    current?: WeatherData;
    next?: WeatherData;
    dest?: WeatherData;
  }>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadWeather() {
      setLoading(true);
      try {
        const currSt = journey.currentStation || journey.previousStation || journey.stations[0];
        const nextSt = journey.nextStation || journey.stations[journey.stations.length - 1];
        const destSt = journey.stations[journey.stations.length - 1];

        const [currRes, nextRes, destRes] = await Promise.all([
          fetch(`/api/weather?lat=${currSt.lat}&lng=${currSt.lng}&name=${encodeURIComponent(currSt.name)}&code=${currSt.code}`),
          fetch(`/api/weather?lat=${nextSt.lat}&lng=${nextSt.lng}&name=${encodeURIComponent(nextSt.name)}&code=${nextSt.code}`),
          fetch(`/api/weather?lat=${destSt.lat}&lng=${destSt.lng}&name=${encodeURIComponent(destSt.name)}&code=${destSt.code}`),
        ]);

        const [currJson, nextJson, destJson] = await Promise.all([
          currRes.json(),
          nextRes.json(),
          destRes.json(),
        ]);

        setWeatherData({
          current: currJson.data,
          next: nextJson.data,
          dest: destJson.data,
        });
      } catch (e) {
        console.warn('Weather panel loading failed', e);
      } finally {
        setLoading(false);
      }
    }
    loadWeather();
  }, [journey]);

  if (loading || !weatherData.current) {
    return (
      <div className="card-axel p-6 text-center text-sm text-[#6B7280]">
        Loading live station weather updates...
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 font-sans text-lg font-semibold text-[#1A1A1A]">
        <CloudSun size={20} weight="bold" className="text-[#E85A8A]" />
        <span>Station Weather Conditions</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {weatherData.current && (
          <WeatherCard label="Current Station" weather={weatherData.current} />
        )}
        {weatherData.next && (
          <WeatherCard label="Next Station" weather={weatherData.next} />
        )}
        {weatherData.dest && (
          <WeatherCard label="Destination" weather={weatherData.dest} />
        )}
      </div>
    </div>
  );
}
