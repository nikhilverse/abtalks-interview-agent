/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f4ff',
          100: '#e0e8ff',
          200: '#c7d6fe',
          300: '#a4bcfd',
          400: '#7b98fa',
          500: '#536df6',
          600: '#3b4bf0',
          700: '#2e38d7',
          800: '#2830ae',
          900: '#262d89',
          950: '#171a53',
        },
        abtalks: {
          gold: '#D4AF37',
          cyan: '#00f2fe',
          purple: '#4facfe',
          dark: '#0B0F17',
          card: '#131A29',
          border: '#1E293B',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(83, 109, 246, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(83, 109, 246, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}
