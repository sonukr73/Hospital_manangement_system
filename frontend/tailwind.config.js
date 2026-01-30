/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#4fd1c5', // Teals
          DEFAULT: '#319795',
          dark: '#285e61',
        },
        brand: {
          light: '#63b3ed', // Blues
          DEFAULT: '#3182ce',
          dark: '#2c5282',
        }
      }
    },
  },
  plugins: [],
}
