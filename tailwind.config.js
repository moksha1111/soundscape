/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        red: {
          DEFAULT: '#e53935',
          hover: '#ef5350',
          dark: '#c62828',
        },
        dark: {
          DEFAULT: '#0f0f0f',
          card: '#1a1a1a',
          surface: '#141414',
          border: 'rgba(255,255,255,0.08)',
        },
      },
      fontFamily: {
        heading: ['"Barlow Condensed"', '"Arial Narrow"', 'Arial', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      backgroundImage: {
        'logo-gradient': 'linear-gradient(135deg, #e040fb 0%, #e53935 100%)',
        'red-gradient': 'linear-gradient(135deg, #e53935 0%, #ff6f00 100%)',
      },
    },
  },
  plugins: [],
}

