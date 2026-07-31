'use client';

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Train, ArrowRight, Search } from 'lucide-react';
import { useFavoritesStore } from '@/store/favorites';
import { FavoriteButton } from '@/features/favorites/FavoriteButton';
import { EmptyState } from '@/components/ui/EmptyState';

export default function FavoritesPage() {
  const { favorites } = useFavoritesStore();

  return (
    <div className="space-y-8 py-4">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500/20 to-pink-500/10 border border-rose-500/20">
          <Heart className="h-6 w-6 text-rose-400 fill-rose-400/30" />
          <div className="absolute inset-0 rounded-2xl bg-rose-500/10 blur-lg" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-white">My Favorites</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {favorites.length > 0
              ? `${favorites.length} saved train${favorites.length !== 1 ? 's' : ''}`
              : 'No saved trains yet'}
          </p>
        </div>
      </div>

      {/* Favorites Grid */}
      {favorites.length === 0 ? (
        <EmptyState
          title="No favorites yet"
          description="Heart any train from the live tracking page to save it here for quick access."
          action={
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-blue-500/25 bg-blue-500/15 px-5 py-2.5 text-xs font-semibold text-blue-300 hover:bg-blue-500/25 hover:border-blue-500/40 transition-all duration-200"
            >
              <Search className="h-3.5 w-3.5" />
              Search Trains
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {favorites.map((train, idx) => (
              <motion.div
                key={train.id || train.number}
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -8 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
              >
                <Link
                  href={`/train/${train.number}`}
                  className="glass-card group relative flex items-center justify-between rounded-2xl p-4 border border-white/8 hover:border-blue-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-glass-hover"
                >
                  {/* Subtle hover glow */}
                  <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_at_0%_0%,rgba(59,130,246,0.06)_0%,transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative flex items-center gap-3 min-w-0">
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition-colors border border-blue-500/15">
                      <Train className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] font-bold text-blue-400 block">
                        #{train.number}
                      </span>
                      <h3 className="font-display font-semibold text-white text-sm truncate">
                        {train.name}
                      </h3>
                      {train.origin?.name && (
                        <div className="flex items-center gap-1 text-[11px] text-slate-600 mt-0.5">
                          <span className="truncate max-w-[80px]">{train.origin.name}</span>
                          <ArrowRight className="h-2.5 w-2.5 flex-shrink-0" />
                          <span className="truncate max-w-[80px]">{train.destination.name}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <FavoriteButton train={train} size="sm" className="relative flex-shrink-0 ml-2 z-10" />
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
