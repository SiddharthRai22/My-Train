'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Train, Heart, Globe, List, X, ArrowRight } from '@phosphor-icons/react';
import { cn } from '@/utils/cn';
import { useFavoritesStore } from '@/store/favorites';

export function Navbar() {
  const pathname = usePathname();
  const { favorites } = useFavoritesStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleTrackClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    window.dispatchEvent(new CustomEvent('focus-search'));
    if (pathname === '/') {
      e.preventDefault();
      const input = document.getElementById('search-input') as HTMLInputElement | null;
      if (input) {
        input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        input.focus();
      }
    }
  };

  const navLinks = [
    { href: '/', label: 'Home', isActive: pathname === '/' },
    { href: '/#stories', label: 'Testimonials', isActive: false },
    { href: '/#how-it-works', label: 'How it works', isActive: false },
    { href: '/favorites', label: 'Saved trains', isActive: pathname.startsWith('/favorites'), isFav: true },
  ];

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full bg-[#FFFFFF]/95 backdrop-blur-sm transition-colors duration-200',
        scrolled ? 'border-b border-[#E5E7EB]' : 'border-b border-transparent'
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-4">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A8A]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E85A8A] text-white">
            <Train size={20} weight="bold" />
          </span>
          <span className="font-sans text-lg font-bold tracking-tight text-[#1A1A1A]">
            My Train
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded bg-[#00D09C] px-2 py-0.5 type-label text-[#1A1A1A]">
            LIVE
          </span>
        </Link>

        {/* Center-Right Links + Far-Right CTA */}
        <div className="hidden md:flex items-center gap-7">
          <nav aria-label="Primary navigation" className="flex items-center gap-6">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.isActive ? 'page' : undefined}
                className={cn(
                  'inline-flex items-center gap-1.5 type-navigation transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A8A] rounded-md px-1 py-0.5',
                  item.isActive
                    ? 'text-[#E85A8A] font-semibold'
                    : 'text-[#1A1A1A] hover:text-[#E85A8A]'
                )}
              >
                {item.isFav && <Heart size={15} weight={item.isActive ? 'fill' : 'regular'} className="text-[#E85A8A]" />}
                <span>{item.label}</span>
                {item.isFav && favorites.length > 0 && (
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded bg-[#00D09C] px-1.5 type-label text-[#1A1A1A]">
                    {favorites.length > 9 ? '9+' : favorites.length}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/?search=1"
              onClick={handleTrackClick}
              className="btn-action-sm"
            >
              <span>Track Train</span>
              <ArrowRight size={14} weight="bold" />
            </Link>

            <span
              aria-label="Region India, English"
              title="Indian Railways (English)"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-2 type-label text-[#1A1A1A]"
            >
              <Globe size={15} weight="bold" className="text-[#6B7280]" />
              <span>IN</span>
            </span>
          </div>
        </div>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-2">
          <Link
            href="/?search=1"
            onClick={handleTrackClick}
            className="btn-action-sm px-4 py-2 text-xs"
          >
            Track
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#FFFFFF] text-[#1A1A1A] hover:bg-[#F8F9FA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A8A]"
          >
            {mobileOpen ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5E7EB] bg-[#FFFFFF] px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'flex items-center justify-between rounded-xl px-4 py-3 type-navigation',
                  item.isActive
                    ? 'bg-[#F8F9FA] text-[#E85A8A] font-semibold'
                    : 'text-[#1A1A1A] hover:bg-[#F8F9FA]'
                )}
              >
                <span>{item.label}</span>
                {item.isFav && favorites.length > 0 && (
                  <span className="badge-success">{favorites.length}</span>
                )}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
