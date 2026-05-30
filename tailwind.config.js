/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Tara Brand Colors
        magenta: {
          50:  '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#e91e8c',  // Primary brand magenta
          600: '#d91f8c',  // Tara magenta accent
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
        medical: {
          blue:    '#1E4B8E',  // Deep medical blue
          'blue-light': '#3B82F6',
          'blue-soft': '#EFF6FF',
          'blue-mid': '#DBEAFE',
          teal:    '#0D9488',
          'teal-light': '#CCFBF1',
          white:   '#FFFFFF',
          gray:    '#F8FAFC',
          'gray-mid': '#E2E8F0',
          dark:    '#0F172A',
          'text':  '#334155',
          'text-light': '#64748B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #1E4B8E 0%, #1a3a6e 40%, #0f2650 100%)',
        'card-gradient': 'linear-gradient(135deg, #ffffff 0%, #EFF6FF 100%)',
        'magenta-gradient': 'linear-gradient(135deg, #d91f8c 0%, #e91e8c 50%, #be185d 100%)',
        'success-gradient': 'linear-gradient(135deg, #0D9488 0%, #0f766e 100%)',
      },
      boxShadow: {
        'card':   '0 4px 24px rgba(30,75,142,0.10)',
        'popup':  '0 24px 64px rgba(30,75,142,0.22)',
        'magenta':'0 8px 32px rgba(217,31,140,0.28)',
        'btn':    '0 4px 16px rgba(30,75,142,0.20)',
      },
      animation: {
        'float':    'float 4s ease-in-out infinite',
        'pulse-slow':'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer':  'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
