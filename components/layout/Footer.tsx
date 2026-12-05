import React from 'react';
import Link from 'next/link';
import { Train } from '@phosphor-icons/react/dist/ssr';

export function Footer() {
  return (
    <footer className="border-t border-[#E5E7EB] bg-[#F8F9FA] py-12 px-4 sm:px-6 mb-16 md:mb-0">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E85A8A] text-white">
            <Train size={18} weight="bold" />
          </span>
          <div>
            <p className="font-sans text-sm font-bold text-[#1A1A1A]">My Train</p>
            <p className="font-sans text-xs text-[#6B7280]">
              Live Indian Railways tracking, ETAs, weather, and route terrain.
            </p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
          <Link
            href="/"
            className="type-navigation text-[#6B7280] hover:text-[#E85A8A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A8A] rounded px-1"
          >
            Track train
          </Link>
          <Link
            href="/favorites"
            className="type-navigation text-[#6B7280] hover:text-[#E85A8A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A8A] rounded px-1"
          >
            Saved trains
          </Link>
          <Link
            href="/privacy"
            className="type-navigation text-[#6B7280] hover:text-[#E85A8A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A8A] rounded px-1"
          >
            Privacy policy
          </Link>
          <Link
            href="/terms"
            className="type-navigation text-[#6B7280] hover:text-[#E85A8A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A8A] rounded px-1"
          >
            Terms of use
          </Link>
        </nav>
      </div>
    </footer>
  );
}
