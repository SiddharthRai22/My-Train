import React from 'react';
import Link from 'next/link';
import { Train, ArrowLeft } from '@phosphor-icons/react/dist/ssr';

export default function NotFound() {
  return (
    <section className="py-20 px-4 flex flex-col items-center justify-center text-center">
      <div className="card-axel p-8 sm:p-12 max-w-md w-full space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F8F9FA] border border-[#E5E7EB] text-[#E85A8A]">
          <Train size={32} weight="bold" />
        </div>

        <div className="space-y-2">
          <span className="badge-success">404</span>
          <h1 className="type-section-display">Page not found</h1>
          <p className="type-body text-[#6B7280]">
            The train route or page you requested could not be found.
          </p>
        </div>

        <Link href="/" className="btn-action w-full">
          <ArrowLeft size={18} weight="bold" />
          <span>Back to Train Search</span>
        </Link>
      </div>
    </section>
  );
}
