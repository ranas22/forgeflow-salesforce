/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#09101f',
        canvas: '#f7f8fc',
        signal: '#4d5fff',
        mint: '#55e6bc',
      },
      fontFamily: {
        display: ['"DM Sans"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        float: '0 24px 80px rgba(20, 36, 79, 0.12)',
      },
    },
  },
  plugins: [],
}
