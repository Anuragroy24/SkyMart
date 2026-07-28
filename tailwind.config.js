/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#C6F135',
          dark: '#a8d426',
        },
        base: {
          DEFAULT: '#000000',
          card: '#0d0d0d',
          border: '#242424',
        },
      },
    },
  },
  plugins: [],
}
