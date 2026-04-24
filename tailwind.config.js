/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        dm: ['DM Sans', 'sans-serif'],
      },
      colors: {
        civic: {
          50: '#EBF2FF',
          100: '#C3D9FF',
          400: '#3B82F6',
          600: '#1A56DB',
          800: '#1E3A8A',
        }
      }
    },
  },
  plugins: [],
}
