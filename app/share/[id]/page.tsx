'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowRight } from '@phosphor-icons/react';
import { useLiveJourney } from '@/hooks/useLiveJourney';
import { JourneyCard } from '@/components/journey/JourneyCard';
import { Timeline } from '@/components/journey/Timeline';
import { Skeleton } from '@/components/ui/Skeleton';
import dynamic from 'next/dynamic';

const MapView = dynamic(() => import('@/features/maps/MapView'), {
  ssr: false,
  loading: () => <Skeleton className="h-[420px] w-full rounded-2xl" />,
});

export default function ShareJourneyPage({ params }: { params: { id: string } }) {
  const { data: journey, isLoading } = useLiveJourney(params.id);

  if (isLoading || !journey) {
    return (
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-6">
        <Skeleton className="h-56 w-full" />
        <Skeleton className="h-[420px] w-full" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6 py-8">
      <div className="surface-axel flex flex-wrap items-center justify-between gap-4 px-6 py-3">
        <div className="flex items-center gap-2">
          <span className="badge-success">
            <ShieldCheck size={14} weight="bold" />
            SHARED LIVE JOURNEY
          </span>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#E85A8A] hover:text-[#D64A7A] transition-colors"
        >
          <span>Track another train</span>
          <ArrowRight size={15} weight="bold" />
        </Link>
      </div>

      <JourneyCard journey={journey} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <MapView journey={journey} className="h-[420px] w-full" />
        </div>
        <div className="lg:col-span-5">
          <Timeline stations={journey.stations} />
        </div>
      </div>
    </div>
  );
}
