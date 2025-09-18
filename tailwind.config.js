/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'sf-pro': ['SF Pro', 'system-ui', 'sans-serif'],
      },
      colors: {
        'neutral-40': '#5c5c5c',
        'neutral-100': '#ffffff',
        'electric-blue-40': '#0250d9',
        'on-surface-3': '#03234d',
        'on-surface-2': '#2e2e2e',
        'border-1': '#c9c9c9',
      }
    },
  },
  plugins: [],
}
