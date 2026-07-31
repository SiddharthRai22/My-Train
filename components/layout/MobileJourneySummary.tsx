'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Clock, Gauge } from 'lucide-react';
import { LiveJourney } from '@/types/train';
import { cn } from '@/utils/cn';

interface MobileJourneySummaryProps {
  journey: LiveJourney;
}

export function MobileJourneySummary({ journey }: MobileJourneySummaryProps) {
  const progress = Math.min(journey.completionPercentage, 100);
  const delayPositive = journey.delayMinutes > 0;

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="md:hidden glass-card rounded-2xl border border-white/8 shadow-glass p-4 space-y-3"
    >
      {/* Train name & delay */}
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500">Live Journey</p>
          <h2 className="font-display font-bold text-sm text-white truncate mt-0.5">{journey.name}</h2>
        </div>
        <span
          className={cn(
            'flex-shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold border font-mono',
            delayPositive
              ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
              : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
          )}
        >
          {delayPositive ? `+${journey.delayMinutes}m late` : 'On time'}
        </span>
      </div>

      {/* Progress bar */}
      <div>
        <div className="flex items-center justify-between text-[10px] text-slate-600 mb-1.5">
          <span className="truncate max-w-[35%]">{journey.origin.code}</span>
          <span className="font-mono font-bold text-blue-400">{progress.toFixed(0)}%</span>
          <span className="truncate max-w-[35%] text-right">{journey.destination.code}</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/8 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 shadow-[0_0_6px_rgba(59,130,246,0.5)]"
          />
        </div>
      </div>

      {/* Stats row */}
      <div className="flex items-center gap-3 pt-1 border-t border-white/6">
        {[
          { icon: Gauge, value: `${journey.speedKmh} km/h`, label: 'Speed', color: 'text-blue-400' },
          { icon: Activity, value: `${journey.distanceCoveredKm} km`, label: 'Covered', color: 'text-cyan-400' },
          { icon: Clock, value: journey.ETA, label: 'ETA', color: 'text-emerald-400' },
        ].map(({ icon: Icon, value, label, color }) => (
          <div key={label} className="flex-1 flex items-center gap-1.5 min-w-0">
            <Icon className={cn('h-3.5 w-3.5 flex-shrink-0', color)} />
            <div className="min-w-0">
              <p className="font-mono text-[11px] font-bold text-white truncate">{value}</p>
              <p className="text-[9px] text-slate-600">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
