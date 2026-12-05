'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ShareNetwork, Check, MapPin, CloudSun, Mountains, WarningCircle } from '@phosphor-icons/react';
import { useLiveJourney } from '@/hooks/useLiveJourney';
import { JourneyCard } from '@/components/journey/JourneyCard';
import { Timeline } from '@/components/journey/Timeline';
import { Skeleton } from '@/components/ui/Skeleton';
import { WeatherPanel } from '@/features/weather/WeatherPanel';
import { AnalyticsDashboard } from '@/features/analytics/AnalyticsDashboard';
import { TerrainPanel } from '@/features/terrain/TerrainPanel';
import { MobileJourneySummary } from '@/components/layout/MobileJourneySummary';
import { FavoriteButton } from '@/features/favorites/FavoriteButton';
import { cn } from '@/utils/cn';
import dynamic from 'next/dynamic';

const MapView = dynamic(() => import('@/features/maps/MapView'), {
  ssr: false,
  loading: () => (
    <div className="flex h-[480px] w-full items-center justify-center rounded-2xl bg-[#F8F9FA]">
      <Skeleton className="h-full w-full rounded-2xl" />
    </div>
  ),
});

const TABS = [
  { id: 'map', label: 'Live Map', icon: MapPin },
  { id: 'weather', label: 'Weather', icon: CloudSun },
  { id: 'analytics', label: 'Terrain & Analytics', icon: Mountains },
] as const;

type TabId = (typeof TABS)[number]['id'];

const STATUS_CONFIG: Record<string, { label: string; badgeClass: string }> = {
  running: {
    label: 'Running',
    badgeClass: 'bg-[#00D09C] text-[#1A1A1A] border-[#00D09C]',
  },
  not_started: {
    label: 'Not Started',
    badgeClass: 'bg-[#F8F9FA] text-[#6B7280] border-[#E5E7EB]',
  },
  completed: {
    label: 'Journey Complete',
    badgeClass: 'bg-[#00D09C] text-[#1A1A1A] border-[#00D09C]',
  },
  cancelled: {
    label: 'Cancelled',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
  },
};

export default function TrainJourneyPage({ params }: { params: { id: string } }) {
  const trainId = params.id;
  const { data: journey, isLoading, isError, error, refetch, isRefetching } = useLiveJourney(trainId);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>('map');

  const handleShare = () => {
    if (typeof window === 'undefined') return;
    const shareUrl = window.location.href;
    if (typeof navigator.share === 'function') {
      navigator
        .share({ title: `My Train — ${journey?.name || `Train #${trainId}`}`, url: shareUrl })
        .catch(() => {
          navigator.clipboard.writeText(shareUrl);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        });
    } else {
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6 py-8">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-44 w-full" />
        <Skeleton className="h-12 w-80" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Skeleton className="lg:col-span-7 h-[480px]" />
          <Skeleton className="lg:col-span-5 h-[480px]" />
        </div>
      </div>
    );
  }

  if (isError || !journey) {
    const errMsg = (error as Error)?.message || '';
    const isQuotaError =
      errMsg.includes('QUOTA_EXCEEDED') || errMsg.includes('TOO_MANY_REQUESTS') || errMsg.includes('Daily quota');
    const decodedId = decodeURIComponent(trainId);

    return (
      <div className="py-10 px-4 max-w-2xl mx-auto space-y-6">
        <Link href="/" className="btn-outline inline-flex">
          <ArrowLeft size={16} weight="bold" />
          <span>Back to search</span>
        </Link>

        {isQuotaError ? (
          <div className="card-axel p-8 text-center space-y-4">
            <h1 className="type-section-display text-2xl">API Quota Reached</h1>
            <p className="type-body text-[#6B7280] max-w-sm mx-auto">
              The RailRadar free tier allows 50 requests/day. Live tracking resumes tomorrow or after upgrading your plan.
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap pt-2">
              <a
                href="https://railradar.in/developers"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-action-sm"
              >
                Upgrade API Plan
              </a>
              <Link href="/" className="btn-outline">
                Back to search
              </Link>
            </div>
          </div>
        ) : (
          <div className="card-axel p-8 text-center space-y-6">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA] text-[#E85A8A]">
              <WarningCircle size={28} weight="bold" />
            </div>

            <div className="space-y-2 max-w-md mx-auto">
              <h1 className="type-section-display text-2xl">Train not found</h1>
              <p className="type-body text-[#6B7280]">
                We could not find a live Indian Railways train matching{' '}
                <span className="rounded bg-[#F8F9FA] border border-[#E5E7EB] px-2 py-0.5 font-label font-bold text-[#1A1A1A]">
                  {decodedId}
                </span>
                . Check the 5-digit train number and try again.
              </p>
            </div>

            <div className="max-w-md mx-auto">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const input = form.elements.namedItem('searchQuery') as HTMLInputElement;
                  if (input && input.value.trim()) {
                    window.location.href = `/train/${encodeURIComponent(input.value.trim())}`;
                  }
                }}
                className="flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#FFFFFF] p-1.5"
              >
                <input
                  name="searchQuery"
                  type="text"
                  placeholder="Enter 5-digit number (14674) or name..."
                  className="flex-1 bg-transparent px-4 py-2 text-sm text-[#1A1A1A] placeholder-[#6B7280] outline-none"
                />
                <button type="submit" className="btn-action-sm">
                  Search
                </button>
              </form>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#E5E7EB]">
              <p className="type-label text-[#6B7280] uppercase">Try an active train</p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {[
                  { num: '14674', name: 'Shaheed Express' },
                  { num: '12951', name: 'Tejas Rajdhani' },
                  { num: '22436', name: 'Vande Bharat' },
                  { num: '12001', name: 'Shatabdi Express' },
                  { num: '12301', name: 'Howrah Rajdhani' },
                ].map(({ num, name }) => (
                  <Link
                    key={num}
                    href={`/train/${num}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-1.5 text-xs font-medium text-[#1A1A1A] hover:border-[#E85A8A] hover:text-[#E85A8A] transition-colors"
                  >
                    <span className="font-label font-bold">{num}</span>
                    <span className="text-[#6B7280]">· {name}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button type="button" onClick={() => refetch()} className="btn-outline">
                Retry request
              </button>
              <Link href="/" className="btn-action-sm">
                Back to home
              </Link>
            </div>
          </div>
        )}
      </div>
    );
  }

  const statusCfg = STATUS_CONFIG[journey.status] || STATUS_CONFIG.running;

  const trainForFavorite = {
    id: journey.trainId,
    number: journey.number,
    name: journey.name,
    origin: journey.origin,
    destination: journey.destination,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6 py-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <Link href="/" className="btn-outline">
          <ArrowLeft size={16} weight="bold" />
          <span>Back</span>
        </Link>

        <div className="flex items-center gap-2.5">
          <span className={cn('inline-flex items-center gap-1.5 rounded border px-2.5 py-1 type-label', statusCfg.badgeClass)}>
            {statusCfg.label}
          </span>

          <FavoriteButton train={trainForFavorite} />

          <button type="button" onClick={handleShare} className="btn-action-sm">
            {copied ? <Check size={16} weight="bold" /> : <ShareNetwork size={16} weight="bold" />}
            <span className="hidden sm:inline">{copied ? 'Copied!' : 'Share'}</span>
          </button>
        </div>
      </div>

      <MobileJourneySummary journey={journey} />

      <div className="hidden md:block">
        <JourneyCard journey={journey} onRefresh={() => refetch()} isRefreshing={isRefetching} />
      </div>

      {(journey.status === 'not_started' || journey.status === 'cancelled') && (
        <div className="surface-axel flex items-center gap-3 p-4">
          <WarningCircle size={20} weight="bold" className="text-[#E85A8A] flex-shrink-0" />
          <p className="type-body text-[#1A1A1A] text-sm">
            {journey.status === 'not_started'
              ? `Train #${journey.number} hasn't departed yet. Live tracking activates once the journey begins.`
              : `Train #${journey.number} has been cancelled. Please check NTES for alternate arrangements.`}
          </p>
        </div>
      )}

      {/* Tab Selector */}
      <div className="inline-flex items-center gap-1 rounded-full border border-[#E5E7EB] bg-[#F8F9FA] p-1 flex-wrap">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={cn(
              'flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap',
              activeTab === id
                ? 'bg-[#E85A8A] text-white'
                : 'text-[#6B7280] hover:text-[#1A1A1A]'
            )}
          >
            <Icon size={16} weight="bold" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 xl:col-span-8 space-y-6">
          {activeTab === 'map' && <MapView journey={journey} className="h-[480px] w-full" />}
          {activeTab === 'weather' && <WeatherPanel journey={journey} />}
          {activeTab === 'analytics' && (
            <>
              <AnalyticsDashboard journey={journey} />
              <TerrainPanel trainId={journey.trainId} />
            </>
          )}
        </div>

        <div className="lg:col-span-5 xl:col-span-4">
          <Timeline
            stations={journey.stations}
            currentStationCode={journey.currentStation?.code}
          />
        </div>
      </div>
    </div>
  );
}
