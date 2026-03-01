/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./frontend/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: {
          50: '#fef7f0',
          100: '#fed7aa',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#92400e',
          900: '#78350f',
        },
      },
    },
  },
  plugins: [],
}
