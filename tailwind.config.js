/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'olympic-blue': '#0057A8',
        'olympic-red': '#EF3340',
        'olympic-gold': '#F4C430',
        'olympic-dark': '#1A1A2E',
        'olympic-light': '#F5F5F5',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
