import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from '@phosphor-icons/react/dist/ssr';

export const metadata = {
  title: 'Privacy Policy — My Train',
  description: 'How My Train handles your search history and saved trains.',
};

export default function PrivacyPage() {
  return (
    <article className="py-12 px-4 max-w-2xl mx-auto space-y-8">
      <Link href="/" className="btn-outline inline-flex">
        <ArrowLeft size={16} weight="bold" />
        <span>Back to home</span>
      </Link>

      <div className="card-axel p-6 sm:p-8 space-y-6">
        <header className="space-y-2">
          <span className="badge-success">Legal</span>
          <h1 className="type-section-display">Privacy policy</h1>
        </header>

        <div className="space-y-4 type-body text-[#1A1A1A]">
          <p>
            My Train does not require an account or collect personal identity information. Your saved trains and recent searches remain stored locally in your browser.
          </p>
          <p className="text-[#6B7280]">
            When you search for a train or open a live journey page, the app requests live status from RailRadar, vector tiles from MapTiler, station weather from OpenWeather, and elevation profiles from OpenTopography.
          </p>
          <p className="text-[#6B7280]">
            You can clear your recent searches and saved trains at any time directly from the home page or saved trains page.
          </p>
        </div>
      </div>
    </article>
  );
}
