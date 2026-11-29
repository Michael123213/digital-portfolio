/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Space Grotesk', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        // Custom color tokens from design system
        'bg-primary': '#11183f',
        'bg-secondary': '#171d4a',
      },
      animation: {
        'shimmer': 'shimmer 2s ease-in-out',
        'glow-pulse': 'glow-pulse 2s ease-in-out',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0' },
          '50%': { opacity: '0.5' },
        },
      },
    },
  },
  plugins: [],
}
