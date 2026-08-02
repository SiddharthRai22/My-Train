'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Heart } from 'lucide-react';
import { cn } from '@/utils/cn';
import { useFavoritesStore } from '@/store/favorites';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/?search=1', label: 'Search', icon: Search },
  { href: '/favorites', label: 'Saved', icon: Heart },
];

export function BottomNav() {
  const pathname = usePathname();
  const { favorites } = useFavoritesStore();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div className="mx-3 mb-3">
        <div className="glass-nav rounded-2xl border border-white/10 dark:border-blue-500/10 shadow-glass overflow-hidden">
          <div className="flex items-center justify-around px-2 py-1.5">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const isSearchItem = href.includes('search=1');
              const isActive =
                href === '/'
                  ? pathname === '/' && (typeof window === 'undefined' || !window.location.search.includes('search=1'))
                  : isSearchItem
                  ? pathname === '/' && typeof window !== 'undefined' && window.location.search.includes('search=1')
                  : pathname.startsWith(href);
              const isFavoritesTab = href === '/favorites';

              const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
                if (isSearchItem) {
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
                  onClick={handleNavClick}
                  className={cn(
                    'relative flex flex-col items-center gap-0.5 rounded-xl px-5 py-2.5 transition-all duration-200',
                    isActive
                      ? 'text-blue-400'
                      : 'text-slate-500 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="bottom-nav-pill"
                      className="absolute inset-0 rounded-xl bg-blue-500/10 border border-blue-500/20"
                      transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                    />
                  )}

                  <div className="relative z-10">
                    <Icon
                      className={cn(
                        'h-5 w-5 transition-all duration-200',
                        isActive && 'scale-110 drop-shadow-[0_0_6px_rgba(59,130,246,0.6)]'
                      )}
                    />
                    {isFavoritesTab && favorites.length > 0 && (
                      <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-rose-500 text-[7px] font-bold text-white z-20">
                        {favorites.length > 9 ? '9+' : favorites.length}
                      </span>
                    )}
                  </div>

                  <span
                    className={cn(
                      'relative z-10 text-[10px] font-semibold transition-all duration-200',
                      isActive ? 'font-bold' : ''
                    )}
                  >
                    {label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
