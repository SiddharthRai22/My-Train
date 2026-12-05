'use client';

import React from 'react';
import { MagnifyingGlass, Command, X } from '@phosphor-icons/react';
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
        'relative flex items-center rounded-2xl px-4 py-3.5 transition-colors bg-[#FFFFFF] border border-[#E5E7EB] text-[#1A1A1A] focus-within:border-[#E85A8A] focus-within:ring-2 focus-within:ring-[#E85A8A]/20',
        className
      )}
    >
      <MagnifyingGlass size={18} weight="bold" className="flex-shrink-0 text-[#6B7280]" />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        placeholder="Enter train number or name (e.g. 12951, Rajdhani)..."
        className="w-full bg-transparent px-3 text-sm font-normal text-[#1A1A1A] placeholder-[#6B7280] outline-none"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="flex h-6 w-6 items-center justify-center rounded-full text-[#6B7280] hover:bg-[#F8F9FA] hover:text-[#1A1A1A] transition-colors"
        >
          <X size={14} weight="bold" />
        </button>
      ) : (
        <kbd className="hidden sm:inline-flex items-center gap-1 rounded border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 type-label text-[#6B7280]">
          <Command size={12} weight="bold" /> K
        </kbd>
      )}
    </div>
  );
}
