/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0B0F1A',
        surface: '#161B2E',
        'surface-2': '#1B2138',
        border: '#232B45',
        mint: '#34D399',
        cyan: '#22D3EE',
        income: '#34D399',
        expense: '#FB7185',
        'text-primary': '#E5E9F0',
        'text-secondary': '#8B93A7',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        '2xl': '1rem',
      },
      boxShadow: {
        glow: '0 0 24px -6px rgba(52, 211, 153, 0.45)',
        'glow-sm': '0 0 12px -4px rgba(52, 211, 153, 0.35)',
        card: '0 8px 30px -12px rgba(0, 0, 0, 0.6)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        shimmer: 'shimmer 6s linear infinite',
      },
    },
  },
  plugins: [],
}
