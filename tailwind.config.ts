import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366f1',
        secondary: '#8b5cf6',
        accent: '#ec4899',
        dark: '#0f172a',
        'dark-lighter': '#1e293b',
        // Reverse VIBGYOR - Visually Stunning Palette
        petal: {
          magenta: '#d946ef',
          cyan: '#06b6d4',
          lime: '#84cc16',
          coral: '#fb7185',
          blue: '#3b82f6',
          pink: '#ec4899',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'bloom': 'bloom 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'petal-open': 'petalOpen 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'morph': 'morph 1s cubic-bezier(0.76, 0, 0.24, 1) forwards',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center',
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center',
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        bloom: {
          '0%': { transform: 'scale(0) rotate(0deg)', opacity: '0' },
          '100%': { transform: 'scale(1) rotate(180deg)', opacity: '1' },
        },
        petalOpen: {
          '0%': { transform: 'scale(0.8) rotate(-90deg)', opacity: '0' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
        morph: {
          '0%': { 'border-radius': '50%', transform: 'scale(1)' },
          '50%': { 'border-radius': '30%', transform: 'scale(1.2)' },
          '100%': { 'border-radius': '0%', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
}
export default config
