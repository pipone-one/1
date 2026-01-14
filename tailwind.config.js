/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vapor: {
          bg: '#050511', // Deep dark
          surface: '#0d0d1e', // Slightly lighter for cards
          card: '#15152a',
          pink: '#ff2a6d',
          cyan: '#05d9e8',
          purple: '#d300c5',
          yellow: '#f9c80e', // Extra neon
        }
      },
      boxShadow: {
        'neon-pink': '0 0 5px #ff2a6d, 0 0 20px #ff2a6d',
        'neon-cyan': '0 0 5px #05d9e8, 0 0 20px #05d9e8',
        'neon-purple': '0 0 5px #d300c5, 0 0 20px #d300c5',
      }
    },
  },
  plugins: [],
}
