import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './features/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        label: ['var(--font-lato)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-lato)', 'ui-monospace', 'monospace'],
      },
      colors: {
        action: {
          DEFAULT: '#E85A8A',
          hover: '#D64A7A',
        },
        canvas: '#FFFFFF',
        ink: '#1A1A1A',
        'muted-ink': '#6B7280',
        success: '#00D09C',
        surface: '#F8F9FA',
        'axel-border': '#E5E7EB',
        background: '#FFFFFF',
        foreground: '#1A1A1A',
        border: '#E5E7EB',
        input: '#E5E7EB',
        ring: '#E85A8A',
      },
      boxShadow: {
        mockup: '0 24px 60px -12px rgba(26, 26, 26, 0.14)',
        subtle: '0 4px 16px rgba(26, 26, 26, 0.06)',
      },
    },
  },
  plugins: [],
};

export default config;
