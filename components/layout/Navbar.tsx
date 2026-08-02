'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Train, Search, Heart, Zap } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/utils/cn';
import { useFavoritesStore } from '@/store/favorites';
import { motion } from 'framer-motion';

export function Navbar() {
  const pathname = usePathname();
  const { favorites } = useFavoritesStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '/?search=1', label: 'Search', icon: Search, exact: true },
    { href: '/favorites', label: 'Favorites', icon: Heart, exact: false },
  ];

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled ? 'py-2' : 'py-3'
      )}
    >
      <div
        className={cn(
          'glass-nav mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-3 transition-all duration-300',
          scrolled && 'shadow-glass'
        )}
      >
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-glow text-white transition-transform duration-200 group-hover:scale-105">
            <Train className="h-4.5 w-4.5" />
            {/* Live indicator */}
            <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center">
              <span className="absolute h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-white">
              My <span className="gradient-text">Train</span>
            </span>
            <span className="text-[10px] font-mono font-semibold text-slate-400 dark:text-slate-500 tracking-widest uppercase">
              Live Tracker
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center gap-1">
          {links.map(({ href, label, icon: Icon, exact }) => {
            const isSearchLink = href.includes('search=1');
            const isActive = isSearchLink
              ? pathname === '/'
              : exact
              ? pathname === href
              : pathname.startsWith(href);
            const isFav = href === '/favorites';

            const handleSearchClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
              if (isSearchLink) {
                window.dispatchEvent(new CustomEvent('focus-search'));
                if (pathname === '/') {
                  e.preventDefault();
                  const searchInput = document.getElementById('search-input') as HTMLInputElement | null;
                  if (searchInput) {
                    searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    searchInput.focus();
                  }
                }
              }
            };

            return (
              <Link
                key={href}
                href={href}
                onClick={handleSearchClick}
                className={cn(
                  'relative flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200',
                  isActive
                    ? 'bg-blue-500/10 text-blue-400 dark:bg-blue-500/15'
                    : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5'
                )}
              >
                <Icon className={cn('h-3.5 w-3.5', isActive && 'text-blue-400')} />
                <span className="hidden sm:inline">{label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-xl border border-blue-500/30 bg-blue-500/10"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {isFav && favorites.length > 0 && (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white z-10">
                    {favorites.length > 9 ? '9+' : favorites.length}
                  </span>
                )}
              </Link>
            );
          })}

          {/* Live status chip */}
          <div className="hidden sm:flex items-center gap-1.5 ml-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-400">
            <Zap className="h-3 w-3" />
            LIVE
          </div>
        </nav>
      </div>
    </header>
  );
}
