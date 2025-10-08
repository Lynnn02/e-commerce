/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'matte-gold': '#C9AE5D',
        'cream': '#FAFAFA',
        'dark-text': '#111111',
        'gray-text': '#444444',
        'booked-gray': '#CCCCCC',
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
