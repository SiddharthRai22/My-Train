import type { Metadata, Viewport } from 'next';
import { Inter, Lato } from 'next/font/google';
import '@/styles/globals.css';
import QueryProvider from '@/providers/query-provider';
import { Navbar } from '@/components/layout/Navbar';
import { BottomNav } from '@/components/layout/BottomNav';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
});

const lato = Lato({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-lato',
  weight: ['700'],
});

export const metadata: Metadata = {
  title: 'My Train — Live Indian Railways Tracker',
  description:
    'Where is your train? Track live GPS coordinates, station arrival times, delay updates, and route weather for Indian Railways.',
  keywords: ['train tracking', 'My Train', 'live train status', 'Indian Railways', 'train map', 'IRCTC train'],
  authors: [{ name: 'My Train' }],
  manifest: '/manifest.json',
  icons: {
    icon: '/icon.svg',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'My Train',
  },
  openGraph: {
    title: 'My Train — Live Indian Railways Tracker',
    description: 'Live GPS train tracking, station ETAs, and delay intelligence across Indian Railways.',
    type: 'website',
    locale: 'en_IN',
  },
};

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://api.railradar.in" />
        <link rel="preconnect" href="https://api.maptiler.com" />
        <link rel="preconnect" href="https://api.openweathermap.org" />
      </head>
      <body
        className={`${inter.variable} ${lato.variable} font-sans min-h-full flex flex-col bg-[#FFFFFF] text-[#1A1A1A]`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#E85A8A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <QueryProvider>
          <Navbar />
          <main id="main-content" className="flex-1 w-full pb-24 md:pb-12">
            {children}
          </main>
          <Footer />
          <BottomNav />
        </QueryProvider>
      </body>
    </html>
  );
}
