'use client';

import React from 'react';
import { Search, Command, X } from 'lucide-react';
import { cn } from '@/utils/cn';

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  onFocus?: () => void;
  inputRef?: React.RefObject<HTMLInputElement>;
  className?: string;
}

export function SearchBar({ value, onChange, onFocus, inputRef, className }: SearchBarProps) {
  return (
    <div
      className={cn(
        'relative flex items-center rounded-2xl px-4 py-3.5 backdrop-blur-2xl transition-all duration-300 shadow-xl',
        'bg-slate-900/80 border border-white/10 text-white',
        'focus-within:border-blue-500/60 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:shadow-glow',
        className
      )}
    >
      <Search className="h-4.5 w-4.5 flex-shrink-0 text-slate-400 transition-colors group-focus-within:text-blue-400" />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        placeholder="Enter train number or name (e.g. 12951, Rajdhani)..."
        className="w-full bg-transparent px-3 text-sm font-medium text-white placeholder-slate-500 outline-none"
      />
      {value ? (
        <button
          onClick={() => onChange('')}
          className="flex h-6 w-6 items-center justify-center rounded-full text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      ) : (
        <kbd className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-slate-400">
          <Command className="h-3 w-3" /> K
        </kbd>
      )}
    </div>
  );
}
