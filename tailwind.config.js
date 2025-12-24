/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          dark: '#26262B',     // Background Color
          offWhite: '#FEFEFE', // Text Color
          brand: '#D97757'     // Accent Color
        },
      },
    },
    plugins: [],
  }