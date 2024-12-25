/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      container: {
        center: true,
        padding: '1rem',
      },
    },
  },
  
  plugins: [],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'scroll': 'scroll 10s linear infinite',
        'scroll-reverse': 'scroll-reverse 10s linear infinite',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-33.33%)' }
        },
        'scroll-reverse': {
          '0%': { transform: 'translateX(-33.33%)' },
          '100%': { transform: 'translateX(0)' }
        }
      },
    },
  },  
  
};

