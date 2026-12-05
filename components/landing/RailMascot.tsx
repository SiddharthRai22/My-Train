'use client';

import React from 'react';

interface RailMascotProps {
  className?: string;
}

/**
 * Playful flat-shaded pink mascot inspired by design.md.
 * Waving cheerfully with a friendly expression and subtle soft gradients.
 */
export function RailMascot({ className }: RailMascotProps) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="My Train friendly pink mascot waving"
      className={className}
    >
      <defs>
        <linearGradient id="mascotBody" x1="40" y1="30" x2="180" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F472B6" />
          <stop offset="55%" stopColor="#E85A8A" />
          <stop offset="100%" stopColor="#D64A7A" />
        </linearGradient>
        <linearGradient id="mascotBelly" x1="110" y1="110" x2="110" y2="195" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBCFE8" />
          <stop offset="100%" stopColor="#F9A8D4" />
        </linearGradient>
        <linearGradient id="mascotFrill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D64A7A" />
          <stop offset="100%" stopColor="#BE3866" />
        </linearGradient>
      </defs>

      {/* Left Gill / Ear Frills */}
      <path d="M56 72C34 62 20 72 26 84C31 94 48 92 58 88" fill="url(#mascotFrill)" />
      <path d="M52 90C28 88 18 100 26 110C34 118 48 112 58 104" fill="url(#mascotFrill)" />
      <path d="M56 106C36 110 28 122 38 128C46 134 56 124 64 116" fill="url(#mascotFrill)" />

      {/* Right Gill / Ear Frills */}
      <path d="M164 72C186 62 200 72 194 84C189 94 172 92 162 88" fill="url(#mascotFrill)" />
      <path d="M168 90C192 88 202 100 194 110C186 118 172 112 162 104" fill="url(#mascotFrill)" />
      <path d="M164 106C184 110 192 122 182 128C174 134 164 124 156 116" fill="url(#mascotFrill)" />

      {/* Tail curving right */}
      <path
        d="M150 176C178 178 198 160 194 142C191 128 174 136 164 150"
        fill="url(#mascotFrill)"
      />

      {/* Waving Left Arm */}
      <path
        d="M62 134C40 120 26 100 34 88C42 78 58 92 70 118"
        fill="url(#mascotBody)"
      />
      <circle cx="38" cy="92" r="9" fill="#F472B6" />

      {/* Right Arm resting */}
      <path
        d="M156 134C172 142 182 156 172 164C162 172 148 158 144 148"
        fill="url(#mascotBody)"
      />

      {/* Main Body */}
      <rect x="64" y="108" width="92" height="86" rx="46" fill="url(#mascotBody)" />

      {/* Soft Belly */}
      <ellipse cx="110" cy="156" rx="30" ry="30" fill="url(#mascotBelly)" />

      {/* Head */}
      <rect x="54" y="44" width="112" height="86" rx="43" fill="url(#mascotBody)" />

      {/* Tiny Rail Conductor Badge on Belly */}
      <rect x="92" y="146" width="36" height="20" rx="6" fill="#00D09C" />
      <text
        x="110"
        y="160"
        textAnchor="middle"
        fill="#1A1A1A"
        fontSize="10"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        LIVE
      </text>

      {/* Eyes */}
      <circle cx="86" cy="84" r="7" fill="#1A1A1A" />
      <circle cx="84" cy="81.5" r="2.5" fill="#FFFFFF" />
      <circle cx="134" cy="84" r="7" fill="#1A1A1A" />
      <circle cx="132" cy="81.5" r="2.5" fill="#FFFFFF" />

      {/* Rosy Cheeks */}
      <ellipse cx="72" cy="95" rx="7" ry="4.5" fill="#F9A8D4" opacity="0.85" />
      <ellipse cx="148" cy="95" rx="7" ry="4.5" fill="#F9A8D4" opacity="0.85" />

      {/* Friendly Smile */}
      <path
        d="M98 96C103 104 117 104 122 96"
        stroke="#1A1A1A"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
