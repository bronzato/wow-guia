/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          bg: '#0B0820',
          surface: '#161132',
          elevated: '#1E1840',
          border: '#2A1F5C',
        },
        arcane: {
          300: '#B8A5FF',
          400: '#9B80FF',
          500: '#7B5BFF',
          600: '#5E3FE0',
          700: '#4527B8',
        },
        void: {
          400: '#4F3FB2',
          500: '#3B2D8F',
          600: '#2A1F6A',
        },
        starlight: '#E8E2FF',
        muted: '#9089B8',
        gold: {
          400: '#F2CC66',
          500: '#E5B84B',
          600: '#C99A2A',
        },
      },
      fontFamily: {
        display: ['"Cinzel"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-arcane': '0 0 24px rgba(123,91,255,0.35)',
        'glow-arcane-lg': '0 0 48px rgba(123,91,255,0.5)',
        'glow-gold': '0 0 20px rgba(229,184,75,0.35)',
      },
      backgroundImage: {
        'arcane-radial':
          'radial-gradient(ellipse at top, rgba(123,91,255,0.25), transparent 60%), radial-gradient(ellipse at bottom, rgba(59,45,143,0.3), transparent 70%)',
        'starfield':
          'radial-gradient(2px 2px at 20% 30%, rgba(232,226,255,0.6), transparent), radial-gradient(1px 1px at 70% 80%, rgba(184,165,255,0.5), transparent), radial-gradient(1.5px 1.5px at 50% 50%, rgba(232,226,255,0.4), transparent)',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(123,91,255,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(123,91,255,0.6)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
