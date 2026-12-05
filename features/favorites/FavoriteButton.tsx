'use client';

import React from 'react';
import { Heart } from '@phosphor-icons/react';
import { useFavoritesStore } from '@/store/favorites';
import { SearchResult } from '@/types/train';
import { cn } from '@/utils/cn';

interface FavoriteButtonProps {
  train: SearchResult;
  className?: string;
  size?: 'sm' | 'md';
}

export function FavoriteButton({ train, className, size = 'md' }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavoritesStore();
  const isFav = isFavorite(train.id || train.number);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(train);
      }}
      title={isFav ? 'Remove from saved trains' : 'Save train'}
      aria-label={isFav ? 'Remove from saved trains' : 'Save train'}
      className={cn(
        'flex items-center justify-center rounded-full border transition-colors duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A8A]',
        size === 'sm' ? 'h-8 w-8' : 'h-10 w-10',
        isFav
          ? 'bg-[#E85A8A] border-[#E85A8A] text-white hover:bg-[#D64A7A]'
          : 'bg-[#FFFFFF] border-[#E5E7EB] text-[#6B7280] hover:border-[#E85A8A] hover:text-[#E85A8A]',
        className
      )}
    >
      <Heart size={size === 'sm' ? 16 : 18} weight={isFav ? 'fill' : 'regular'} />
    </button>
  );
}
