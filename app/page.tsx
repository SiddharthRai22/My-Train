'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Train,
  ArrowRight,
  MagnifyingGlass,
  SpinnerGap,
  WarningCircle,
  X,
  ClockCounterClockwise,
  CaretLeft,
  CaretRight,
  MapPin,
  CloudSun,
  BellRinging,
  CaretDown,
} from '@phosphor-icons/react';
import { useTrainSearch } from '@/hooks/useTrainSearch';
import { useSearchStore } from '@/store/search';
import { SearchResult } from '@/types/train';
import { cn } from '@/utils/cn';
import { RailMascot } from '@/components/landing/RailMascot';
import { PhoneMockup } from '@/components/landing/PhoneMockup';

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debouncedValue;
}

const QUICK_TRAINS = [
  { num: '12951', name: 'Mumbai Rajdhani' },
  { num: '22436', name: 'Vande Bharat' },
  { num: '12301', name: 'Howrah Rajdhani' },
  { num: '12621', name: 'Tamil Nadu Exp' },
];

const TRUST_PARTNERS = [
  'RailRadar Live',
  'MapTiler Vector',
  'OpenWeather',
  'OpenTopography',
  'NTES Stations',
];

const TESTIMONIALS = [
  {
    id: 'ananya',
    badge: '22m Saved',
    category: 'Rajdhani',
    excerpt:
      'I caught a platform change at Vadodara twenty minutes before arrival without running across the footbridge.',
    fullNote:
      'I caught a platform change at Vadodara twenty minutes before arrival without running across the footbridge. Having the live map and ETA in one clean screen kept our family calm.',
    author: 'Ananya Deshmukh',
    meta: 'Mumbai to New Delhi · Nov 2026',
  },
  {
    id: 'rohan',
    badge: 'On Time',
    category: 'Vande Bharat',
    excerpt:
      'Cleanest train tracker I have used. No clutter, instant 5-digit lookup, and the map follows the train automatically.',
    fullNote:
      'Cleanest train tracker I have used. No clutter, instant 5-digit lookup, and the map follows the train automatically every 30 seconds while we travel.',
    author: 'Rohan Kulkarni',
    meta: 'New Delhi to Varanasi · Oct 2026',
  },
  {
    id: 'meera',
    badge: 'PF 4 Confirmed',
    category: 'Shatabdi',
    excerpt:
      'Shared the live link with my parents so they knew the exact minute to leave home for the station.',
    fullNote:
      'Shared the live link with my parents so they knew the exact minute to leave home for the station. No repeated phone calls asking where the train had reached.',
    author: 'Meera Nair',
    meta: 'Bengaluru to Chennai · Oct 2026',
  },
  {
    id: 'kabir',
    badge: 'Offline Ready',
    category: 'Superfast',
    excerpt:
      'Even when mobile data dropped between junctions, the cached route timeline still showed every upcoming halt.',
    fullNote:
      'Even when mobile data dropped between junctions, the cached route timeline still showed every upcoming halt and total corridor distance.',
    author: 'Kabir Sharma',
    meta: 'Jaipur to Ahmedabad · Sep 2026',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: MagnifyingGlass,
    title: 'Enter your train number',
    desc: 'Type any 5-digit Indian Railways number or train name to pull up the live route immediately.',
  },
  {
    step: '02',
    icon: MapPin,
    title: 'Watch live GPS & ETAs',
    desc: 'Every 30 seconds the map marker, current station halt, and delay minutes update automatically.',
  },
  {
    step: '03',
    icon: CloudSun,
    title: 'Check weather & terrain',
    desc: 'Preview station weather, wind conditions, and elevation changes before stepping onto the platform.',
  },
];

const FAQS = [
  {
    q: 'How often does the train position update?',
    a: 'Live journeys refresh every 30 seconds from RailRadar, updating coordinates, station delays, and estimated arrival times.',
  },
  {
    q: 'Do I need an account to save favorite trains?',
    a: 'No account is required. Saved trains and recent searches are stored locally in your browser for instant access.',
  },
  {
    q: 'What happens if live API quota is reached?',
    a: 'My Train falls back to its built-in Indian Railways schedule dataset so you can continue browsing stations and routes.',
  },
  {
    q: 'Can I share a live journey with family?',
    a: 'Yes. Every live tracking page includes a Share button that copies a public journey link anyone can open.',
  },
];

export default function HomePage() {
  const router = useRouter();
  const { recentSearches, addRecentSearch, clearRecentSearches } = useSearchStore();
  const [inputValue, setInputValue] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);
  const [expandedStories, setExpandedStories] = useState<Record<string, boolean>>({});
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const debouncedQuery = useDebounce(inputValue, 350);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const { data: searchResults, isLoading, isError, isLiveSearch } = useTrainSearch(debouncedQuery);

  const isNumericQuery = /^\d{4,5}$/.test(inputValue.trim());
  const hasNoDbResults = !isLoading && !isError && Array.isArray(searchResults) && searchResults.length === 0;
  const showDirectTrack = isNumericQuery && hasNoDbResults;

  useEffect(() => {
    setSelectedIndex(-1);
  }, [inputValue]);

  useEffect(() => {
    const handleFocusSearch = () => {
      inputRef.current?.focus();
      setIsSearchOpen(true);
      inputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    const keyHandler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        handleFocusSearch();
      }
    };

    const checkUrlSearch = () => {
      if (typeof window !== 'undefined') {
        const searchParams = new URLSearchParams(window.location.search);
        if (searchParams.get('search') === '1') {
          handleFocusSearch();
        }
      }
    };

    checkUrlSearch();
    window.addEventListener('keydown', keyHandler);
    window.addEventListener('focus-search', handleFocusSearch);
    window.addEventListener('popstate', checkUrlSearch);

    return () => {
      window.removeEventListener('keydown', keyHandler);
      window.removeEventListener('focus-search', handleFocusSearch);
      window.removeEventListener('popstate', checkUrlSearch);
    };
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        !inputRef.current?.contains(e.target as Node)
      ) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSelect = (train: SearchResult) => {
    addRecentSearch(train);
    setIsSearchOpen(false);
    setInputValue('');
    router.push(`/train/${train.number}`);
  };

  const handleTrackDirect = (trainNumber: string) => {
    setIsSearchOpen(false);
    setInputValue('');
    router.push(`/train/${trainNumber}`);
  };

  const handlePrimarySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults && searchResults.length > 0) {
      if (selectedIndex >= 0 && selectedIndex < searchResults.length) {
        handleSelect(searchResults[selectedIndex]);
        return;
      }
      const exact = searchResults.find((t) => t.number === inputValue.trim());
      if (exact) {
        handleSelect(exact);
        return;
      }
      handleSelect(searchResults[0]);
      return;
    }
    if (/^\d{5}$/.test(inputValue.trim())) {
      handleTrackDirect(inputValue.trim());
    } else {
      inputRef.current?.focus();
      setIsSearchOpen(true);
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const hasResults = searchResults && searchResults.length > 0;

    if (e.key === 'Escape') {
      setIsSearchOpen(false);
      inputRef.current?.blur();
      return;
    }

    if (!hasResults) {
      if (e.key === 'Enter' && inputValue.trim()) {
        e.preventDefault();
        if (isNumericQuery && /^\d{5}$/.test(inputValue.trim())) {
          handleTrackDirect(inputValue.trim());
        }
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < searchResults.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : searchResults.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < searchResults.length) {
        handleSelect(searchResults[selectedIndex]);
      } else {
        const exact = searchResults.find((t) => t.number === inputValue.trim());
        if (exact) {
          handleSelect(exact);
        } else if (searchResults.length === 1) {
          handleSelect(searchResults[0]);
        }
      }
    }
  };

  const scrollCarousel = (dir: 'left' | 'right') => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({
      left: dir === 'left' ? -360 : 360,
      behavior: 'smooth',
    });
  };

  const showDropdown = isSearchOpen && (inputValue || debouncedQuery);

  return (
    <div>
      {/* ─── Asymmetric Two-Zone Hero (design.md) ─────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 pb-16 sm:pt-12 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Zone: Stat Panel + Headline + Search + Full-width Pink Pill CTA */}
          <div className="lg:col-span-7 space-y-6">
            {/* Hero Stat Panel (#F8F9FA) */}
            <div className="inline-flex flex-wrap items-center gap-4 rounded-2xl bg-[#F8F9FA] px-6 py-4 sm:px-8 sm:py-5 border border-[#E5E7EB]">
              <span className="type-hero-display text-[#1A1A1A] tabular-nums">30s</span>
              <div className="space-y-1">
                <span className="badge-success">LIVE GPS REFRESH</span>
                <p className="type-body text-[#6B7280]">
                  Automatic station &amp; delay tracking across India
                </p>
              </div>
            </div>

            {/* Hero Display Headline */}
            <h1 className="type-hero-display max-w-xl">
              Travel? My Train keeps every stop in sight.
            </h1>

            {/* Subhead */}
            <p className="type-body-large max-w-xl">
              Real-time GPS coordinates, platform numbers, delay updates, and weather intelligence for every Indian Railways train.
            </p>

            {/* Search Input + Full-Width Pink Pill CTA */}
            <div className="relative max-w-xl">
              <form onSubmit={handlePrimarySubmit} className="space-y-3">
                <div
                  className={cn(
                    'flex items-center gap-3 rounded-2xl border bg-[#FFFFFF] px-4 py-3.5 transition-colors',
                    isSearchOpen ? 'border-[#E85A8A] ring-2 ring-[#E85A8A]/20' : 'border-[#E5E7EB] hover:border-[#D1D5DB]'
                  )}
                >
                  {isLoading && inputValue ? (
                    <SpinnerGap size={20} weight="bold" className="text-[#E85A8A] animate-spin flex-shrink-0" />
                  ) : (
                    <MagnifyingGlass size={20} weight="bold" className="text-[#6B7280] flex-shrink-0" />
                  )}

                  <input
                    ref={inputRef}
                    id="search-input"
                    type="text"
                    value={inputValue}
                    onChange={(e) => {
                      setInputValue(e.target.value);
                      setIsSearchOpen(true);
                    }}
                    onFocus={() => setIsSearchOpen(true)}
                    onKeyDown={handleInputKeyDown}
                    placeholder="Enter 5-digit train number (12951) or name (Rajdhani)..."
                    aria-label="Search train number or name"
                    className="w-full bg-transparent text-base font-normal text-[#1A1A1A] placeholder-[#6B7280] outline-none"
                  />

                  {inputValue && (
                    <button
                      type="button"
                      onClick={() => {
                        setInputValue('');
                        setIsSearchOpen(false);
                      }}
                      aria-label="Clear search"
                      className="flex h-7 w-7 items-center justify-center rounded-full text-[#6B7280] hover:bg-[#F8F9FA] hover:text-[#1A1A1A] transition-colors"
                    >
                      <X size={15} weight="bold" />
                    </button>
                  )}

                  <kbd className="hidden sm:inline-flex items-center rounded border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 type-label text-[#6B7280] flex-shrink-0">
                    ⌘K
                  </kbd>
                </div>

                {/* Full-width primary pink pill CTA */}
                <button type="submit" className="btn-action w-full">
                  <span>Start Tracking Now</span>
                  <ArrowRight size={18} weight="bold" />
                </button>
              </form>

              {/* Autocomplete Dropdown */}
              {showDropdown && (
                <div
                  ref={dropdownRef}
                  className="absolute left-0 right-0 top-[62px] z-50 max-h-[360px] overflow-y-auto rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] p-3 shadow-mockup"
                >
                  {isError && (
                    <div className="flex items-center justify-center gap-2 py-4 text-sm text-rose-600">
                      <WarningCircle size={18} weight="bold" />
                      <span>Error loading trains. Please try again.</span>
                    </div>
                  )}

                  {isLoading && isLiveSearch && (
                    <div className="py-6 flex flex-col items-center gap-2 text-sm text-[#6B7280]">
                      <div className="flex items-center gap-2 font-semibold text-[#1A1A1A]">
                        <SpinnerGap size={18} weight="bold" className="text-[#E85A8A] animate-spin" />
                        <span>Searching all Indian Railways trains...</span>
                      </div>
                      <p className="text-xs">Looking up &ldquo;{debouncedQuery}&rdquo;</p>
                    </div>
                  )}

                  {isLoading && !isLiveSearch && (
                    <div className="space-y-2 py-1">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="h-14 rounded-xl skeleton" />
                      ))}
                    </div>
                  )}

                  {hasNoDbResults && !isLoading && (
                    <div className="py-4 space-y-3 text-center">
                      {!isNumericQuery && (
                        <div className="space-y-1.5">
                          <p className="text-sm font-semibold text-rose-600">
                            No train found for &ldquo;{inputValue.trim()}&rdquo;
                          </p>
                          <p className="text-xs text-[#6B7280]">
                            Try entering a 5-digit number such as 12951 or 14674.
                          </p>
                        </div>
                      )}
                      {isNumericQuery && !/^\d{5}$/.test(inputValue.trim()) && (
                        <div className="space-y-1.5">
                          <p className="text-sm font-semibold text-amber-700">
                            Invalid train number length
                          </p>
                          <p className="text-xs text-[#6B7280]">
                            Indian Railways train numbers must be 5 digits.
                          </p>
                        </div>
                      )}
                      {showDirectTrack && /^\d{5}$/.test(inputValue.trim()) && (
                        <button
                          type="button"
                          onClick={() => handleTrackDirect(inputValue.trim())}
                          className="w-full flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-3 text-left hover:border-[#E85A8A] transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E85A8A] text-white">
                              <Train size={18} weight="bold" />
                            </span>
                            <div>
                              <p className="text-sm font-bold text-[#1A1A1A]">#{inputValue.trim()}</p>
                              <p className="text-xs text-[#6B7280]">Track train live via RailRadar</p>
                            </div>
                          </div>
                          <ArrowRight size={16} weight="bold" className="text-[#E85A8A]" />
                        </button>
                      )}
                    </div>
                  )}

                  {searchResults && searchResults.length > 0 && (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between px-2 py-1">
                        <span className="type-label text-[#6B7280] uppercase">
                          {isLiveSearch ? 'Live Results' : inputValue ? 'Matching Trains' : 'Popular Trains'}
                        </span>
                        <span className="type-label text-[#6B7280]">
                          {searchResults.length} result{searchResults.length > 1 ? 's' : ''}
                        </span>
                      </div>
                      {searchResults.map((train, index) => {
                        const isSelected = selectedIndex === index;
                        return (
                          <button
                            key={train.id}
                            type="button"
                            onClick={() => handleSelect(train)}
                            onMouseEnter={() => setSelectedIndex(index)}
                            className={cn(
                              'w-full flex items-center justify-between rounded-xl p-3 text-left border transition-colors',
                              isSelected
                                ? 'bg-[#F8F9FA] border-[#E85A8A]'
                                : 'bg-white border-transparent hover:bg-[#F8F9FA]'
                            )}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#F8F9FA] border border-[#E5E7EB] text-[#E85A8A]">
                                <Train size={18} weight="bold" />
                              </span>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="badge-success">{train.number}</span>
                                  <span className="text-sm font-semibold text-[#1A1A1A] truncate">
                                    {train.name}
                                  </span>
                                </div>
                                {(train.origin.name || train.destination.name) && (
                                  <p className="mt-1 text-xs text-[#6B7280] truncate">
                                    {train.origin.name} ({train.origin.code}) → {train.destination.name} ({train.destination.code})
                                  </p>
                                )}
                              </div>
                            </div>
                            <ArrowRight size={16} weight="bold" className="text-[#E85A8A] flex-shrink-0 ml-2" />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Quick Chips */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="type-label text-[#6B7280]">Popular:</span>
                {QUICK_TRAINS.map(({ num, name }) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      setInputValue(num);
                      setIsSearchOpen(true);
                      inputRef.current?.focus();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#1A1A1A] hover:border-[#E85A8A] hover:text-[#E85A8A] transition-colors"
                  >
                    <span className="font-label font-bold">{num}</span>
                    <span className="text-[#6B7280] hidden sm:inline">· {name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Zone: Phone Mockup + Overlapping Pink Mascot */}
          <div className="lg:col-span-5 relative flex items-center justify-center pt-6 lg:pt-0">
            <div className="relative">
              <PhoneMockup />
              {/* Mascot overlapping boundary between left panel and phone mockup */}
              <div className="hidden sm:block absolute -left-16 -bottom-4 w-36 h-36 pointer-events-none">
                <RailMascot className="w-full h-full drop-shadow-sm" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Grayscale Data Partner Strip ─────────────────────────────────── */}
      <section aria-label="Supported data sources" className="border-y border-[#E5E7EB] bg-[#FFFFFF] py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-wrap items-center justify-center sm:justify-between gap-6">
          <span className="type-label text-[#6B7280] uppercase">Powered by</span>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {TRUST_PARTNERS.map((partner) => (
              <span
                key={partner}
                className="font-sans text-sm sm:text-base font-semibold tracking-tight text-[#6B7280] opacity-80"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Recent Searches ──────────────────────────────────────────────── */}
      {recentSearches.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-16">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <ClockCounterClockwise size={20} weight="bold" className="text-[#E85A8A]" />
              <h2 className="type-section-display text-xl sm:text-2xl">Recent searches</h2>
            </div>
            <button
              type="button"
              onClick={clearRecentSearches}
              className="type-navigation text-[#E85A8A] hover:text-[#D64A7A] transition-colors"
            >
              Clear all
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentSearches.map((train) => (
              <Link
                key={train.id}
                href={`/train/${train.number}`}
                className="card-axel group flex items-center justify-between p-6 hover:border-[#E85A8A] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] text-[#E85A8A] flex-shrink-0">
                    <Train size={20} weight="bold" />
                  </span>
                  <div className="min-w-0">
                    <span className="badge-success mb-1">#{train.number}</span>
                    <h3 className="font-sans text-base font-semibold text-[#1A1A1A] truncate">
                      {train.name}
                    </h3>
                  </div>
                </div>
                <ArrowRight size={18} weight="bold" className="text-[#6B7280] group-hover:text-[#E85A8A] transition-colors flex-shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ─── Testimonials Horizontal Scrolling Carousel (design.md) ────────── */}
      <section id="stories" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 mb-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h2 className="type-section-display">Testimonials</h2>
            <p className="type-body text-[#6B7280] mt-2">
              Real commuter stories from routes across India
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel('left')}
              aria-label="Scroll testimonials left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#FFFFFF] text-[#1A1A1A] hover:bg-[#F8F9FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A8A]"
            >
              <CaretLeft size={18} weight="bold" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel('right')}
              aria-label="Scroll testimonials right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#FFFFFF] text-[#1A1A1A] hover:bg-[#F8F9FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A8A]"
            >
              <CaretRight size={18} weight="bold" />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          tabIndex={0}
          aria-label="Commuter testimonials"
          className="carousel-scroll-hide flex gap-6 overflow-x-auto px-4 sm:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] pb-2 snap-x snap-mandatory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A8A]"
        >
          {TESTIMONIALS.map((item) => {
            const isExpanded = !!expandedStories[item.id];
            return (
              <article
                key={item.id}
                className="card-axel flex flex-col justify-between w-[300px] sm:w-[340px] flex-shrink-0 p-6 snap-start space-y-4"
              >
                <div className="space-y-4">
                  {/* Top-left Mint Badge + Category Tag */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="badge-success">{item.badge}</span>
                    <span className="type-label text-[#6B7280]">{item.category}</span>
                  </div>

                  {/* Left-aligned body copy */}
                  <p className="type-body text-[#1A1A1A]">
                    &ldquo;{isExpanded ? item.fullNote : item.excerpt}&rdquo;
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedStories((prev) => ({
                        ...prev,
                        [item.id]: !prev[item.id],
                      }))
                    }
                    className="font-sans text-sm font-semibold text-[#E85A8A] hover:text-[#D64A7A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A8A] rounded"
                  >
                    {isExpanded ? 'show less' : 'read more'}
                  </button>
                </div>

                <div className="pt-4 border-t border-[#E5E7EB]">
                  <p className="type-navigation text-[#1A1A1A] font-semibold">{item.author}</p>
                  <p className="type-label text-[#6B7280] mt-0.5">{item.meta}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ─── How Live Tracking Works (Surface #F8F9FA) ────────────────────── */}
      <section id="how-it-works" className="bg-[#F8F9FA] border-y border-[#E5E7EB] py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="type-section-display">How live tracking works</h2>
            <p className="type-body-large">
              Automatic railway updates running in the background while you travel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map((item) => (
              <article key={item.step} className="card-axel p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] text-[#E85A8A]">
                    <item.icon size={22} weight="bold" />
                  </span>
                  <span className="badge-success">STEP {item.step}</span>
                </div>
                <div className="space-y-2">
                  <h3 className="font-sans text-lg font-semibold text-[#1A1A1A]">{item.title}</h3>
                  <p className="type-body text-[#6B7280]">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ + Final CTA ──────────────────────────────────────────────── */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 py-20 space-y-16">
        <div className="space-y-8">
          <h2 className="type-section-display text-center">Frequently asked questions</h2>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="card-axel overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-[#F8F9FA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A8A]"
                  >
                    <span className="font-sans text-base font-semibold text-[#1A1A1A]">{faq.q}</span>
                    <CaretDown
                      size={18}
                      weight="bold"
                      className={cn(
                        'text-[#6B7280] flex-shrink-0 transition-transform duration-200',
                        isOpen && 'rotate-180 text-[#E85A8A]'
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 type-body text-[#6B7280]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Card */}
        <div className="surface-axel p-8 sm:p-12 text-center space-y-6">
          <div className="inline-flex items-center gap-2">
            <BellRinging size={20} weight="bold" className="text-[#E85A8A]" />
            <span className="badge-success">FREE · NO SIGNUP REQUIRED</span>
          </div>
          <h2 className="type-section-display">Ready to locate your train?</h2>
          <p className="type-body text-[#6B7280] max-w-lg mx-auto">
            Enter a 5-digit Indian Railways number above to see live map coordinates, arrival estimates, and station weather.
          </p>
          <button
            type="button"
            onClick={() => {
              inputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              inputRef.current?.focus();
              setIsSearchOpen(true);
            }}
            className="btn-action"
          >
            <span>Start Tracking Now</span>
            <ArrowRight size={18} weight="bold" />
          </button>
        </div>
      </section>
    </div>
  );
}
