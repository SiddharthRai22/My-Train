'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { House, MagnifyingGlass, Heart } from '@phosphor-icons/react';
import { cn } from '@/utils/cn';
import { useFavoritesStore } from '@/store/favorites';

const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: House },
  { href: '/?search=1', label: 'Search', icon: MagnifyingGlass },
  { href: '/favorites', label: 'Saved', icon: Heart },
];

export function BottomNav() {
  const pathname = usePathname();
  const { favorites } = useFavoritesStore();

  return (
    <nav aria-label="Bottom navigation" className="fixed bottom-0 left-0 right-0 z-40 md:hidden px-4 pb-3">
      <div className="mx-auto max-w-md rounded-full border border-[#E5E7EB] bg-[#FFFFFF]/95 backdrop-blur-md p-1.5 shadow-subtle">
        <div className="flex items-center justify-around">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const isSearchItem = href.includes('search=1');
            const isActive =
              href === '/'
                ? pathname === '/'
                : isSearchItem
                ? false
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
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative flex flex-1 flex-col items-center gap-0.5 rounded-full px-3 py-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A8A]',
                  isActive ? 'bg-[#E85A8A] text-white' : 'text-[#6B7280] hover:text-[#1A1A1A]'
                )}
              >
                <div className="relative">
                  <Icon size={20} weight={isActive ? 'fill' : 'regular'} />
                  {isFavoritesTab && favorites.length > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded bg-[#00D09C] px-1 type-label text-[#1A1A1A]">
                      {favorites.length > 9 ? '9+' : favorites.length}
                    </span>
                  )}
                </div>
                <span className="font-label text-[11px] font-bold">{label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
