/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1A6B3A',
          mid: '#2E8B57',
          light: '#D5F0E0',
          dark: '#145730',
        },
        accent: '#B45309',
        'bg-page': '#F9FAFB',
        danger: '#DC2626',
        success: '#059669',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        btn: '8px',
      },
      boxShadow: {
        card: '0 4px 20px rgba(0,0,0,0.08)',
        'card-hover': '0 12px 40px rgba(0,0,0,0.16)',
      },
    },
  },
  plugins: [],
}
