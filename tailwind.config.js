/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
      },
      colors: {
        gold: {
          light: '#F5E6E6',
          DEFAULT: '#D4AF37',
          dark: '#B5952F'
        },
        sage: {
          light: '#A3B19F',
          DEFAULT: '#8A9A86',
          dark: '#6F7E6B'
        },
        cream: '#FCFAFA',
        nude: '#E2D5C4',
        graphite: '#2D3748'
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(to right bottom, rgba(252, 250, 250, 0.9), rgba(252, 250, 250, 0.7))'
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
      }
    },
  },
  plugins: [],
}
