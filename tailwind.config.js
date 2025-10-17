/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1f7a8c',
          dark: '#0f5257',
          light: '#d1f0f5',
        },
      },
    },
  },
  plugins: [],
}
