'use client';

import React from 'react';
import { Train, MapPin, CloudSun, CheckCircle } from '@phosphor-icons/react';

export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[310px] rounded-[2.25rem] border-[6px] border-[#1A1A1A] bg-[#FFFFFF] p-4 shadow-mockup">
      {/* Dynamic Island / Speaker */}
      <div className="mx-auto mb-4 h-5 w-24 rounded-full bg-[#1A1A1A]" />

      {/* Screen Content */}
      <div className="space-y-3">
        {/* Top App Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E85A8A] text-white">
              <Train size={15} weight="bold" />
            </span>
            <span className="font-sans text-xs font-bold text-[#1A1A1A]">#12951</span>
          </div>
          <span className="badge-success">On Time</span>
        </div>

        {/* Train Title Card */}
        <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-3 space-y-2">
          <p className="font-sans text-sm font-bold text-[#1A1A1A]">Mumbai Central Rajdhani</p>
          <div className="flex items-center justify-between text-xs text-[#6B7280]">
            <span>MMCT</span>
            <span className="font-label font-bold text-[#1A1A1A]">68% complete</span>
            <span>NDLS</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[#E5E7EB] overflow-hidden">
            <div className="h-full w-[68%] rounded-full bg-[#00D09C]" />
          </div>
        </div>

        {/* Notification Card */}
        <div className="rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] p-3 space-y-1.5 shadow-subtle">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 font-label text-[11px] font-bold text-[#E85A8A]">
              <CheckCircle size={13} weight="fill" />
              LIVE ALERT
            </span>
            <span className="font-label text-[11px] text-[#6B7280]">Just now</span>
          </div>
          <p className="font-sans text-xs font-semibold text-[#1A1A1A]">
            Approaching Vadodara Jn (BRC)
          </p>
          <p className="font-sans text-xs text-[#6B7280]">
            ETA 21:06 · Platform 2 confirmed
          </p>
        </div>

        {/* Mini Telemetry Grid */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-2.5">
            <div className="flex items-center gap-1 text-[#6B7280]">
              <MapPin size={12} weight="bold" />
              <span className="font-label text-[10px] font-bold uppercase">Speed</span>
            </div>
            <p className="mt-1 font-sans text-sm font-bold text-[#1A1A1A]">128 km/h</p>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-2.5">
            <div className="flex items-center gap-1 text-[#6B7280]">
              <CloudSun size={12} weight="bold" />
              <span className="font-label text-[10px] font-bold uppercase">Weather</span>
            </div>
            <p className="mt-1 font-sans text-sm font-bold text-[#1A1A1A]">29°C Clear</p>
          </div>
        </div>
      </div>

      {/* Home Bar */}
      <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-[#E5E7EB]" />
    </div>
  );
}
