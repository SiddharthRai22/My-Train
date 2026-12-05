import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from '@phosphor-icons/react/dist/ssr';

export const metadata = {
  title: 'Terms of Use — My Train',
  description: 'Terms and conditions for using My Train live Indian Railways tracker.',
};

export default function TermsPage() {
  return (
    <article className="py-12 px-4 max-w-2xl mx-auto space-y-8">
      <Link href="/" className="btn-outline inline-flex">
        <ArrowLeft size={16} weight="bold" />
        <span>Back to home</span>
      </Link>

      <div className="card-axel p-6 sm:p-8 space-y-6">
        <header className="space-y-2">
          <span className="badge-success">Legal</span>
          <h1 className="type-section-display">Terms of use</h1>
        </header>

        <div className="space-y-4 type-body text-[#1A1A1A]">
          <p>
            My Train provides live train position estimates, delay metrics, weather data, and elevation profiles for passenger convenience.
          </p>
          <p className="text-[#6B7280]">
            Railway schedules and platform assignments can change without notice. Always confirm final boarding times and platforms with official Indian Railways announcements at the station.
          </p>
          <p className="text-[#6B7280]">
            Third-party feeds are subject to their respective availability and daily rate limits.
          </p>
        </div>
      </div>
    </article>
  );
}
