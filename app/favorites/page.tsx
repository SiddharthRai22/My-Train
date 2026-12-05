'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, Train, ArrowRight, MagnifyingGlass } from '@phosphor-icons/react';
import { useFavoritesStore } from '@/store/favorites';
import { FavoriteButton } from '@/features/favorites/FavoriteButton';
import { EmptyState } from '@/components/ui/EmptyState';

export default function FavoritesPage() {
  const { favorites } = useFavoritesStore();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8 py-10">
      <header className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8F9FA] border border-[#E5E7EB] text-[#E85A8A]">
          <Heart size={24} weight="fill" />
        </div>
        <div>
          <h1 className="type-section-display">Saved Trains</h1>
          <p className="type-body text-[#6B7280] mt-0.5">
            {favorites.length > 0
              ? `${favorites.length} saved train${favorites.length !== 1 ? 's' : ''}`
              : 'No saved trains yet'}
          </p>
        </div>
      </header>

      {favorites.length === 0 ? (
        <EmptyState
          title="No saved trains yet"
          description="Heart any train from the live tracking page to save it here for quick access."
          action={
            <Link href="/" className="btn-action">
              <MagnifyingGlass size={18} weight="bold" />
              <span>Search Trains</span>
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((train) => (
            <Link
              key={train.id || train.number}
              href={`/train/${train.number}`}
              className="card-axel group flex items-center justify-between p-6 hover:border-[#E85A8A] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] text-[#E85A8A]">
                  <Train size={20} weight="bold" />
                </span>
                <div className="min-w-0">
                  <span className="badge-success mb-1">#{train.number}</span>
                  <h2 className="font-sans text-base font-semibold text-[#1A1A1A] truncate">
                    {train.name}
                  </h2>
                  {train.origin?.name && (
                    <div className="flex items-center gap-1 text-xs text-[#6B7280] mt-0.5">
                      <span className="truncate max-w-[90px]">{train.origin.name}</span>
                      <ArrowRight size={12} weight="bold" className="flex-shrink-0" />
                      <span className="truncate max-w-[90px]">{train.destination.name}</span>
                    </div>
                  )}
                </div>
              </div>

              <FavoriteButton train={train} size="sm" className="flex-shrink-0 ml-2" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
