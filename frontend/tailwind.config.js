/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // TNTJ Official Color Palette
        tntj: {
          red: '#E60000',
          green: '#2D6B27',
          black: '#000000',
          white: '#FFFFFF',
        },
        primary: {
          50: '#fef2f2',
          100: '#fee2e2',
          500: '#E60000',
          600: '#cc0000',
          700: '#b30000',
          800: '#990000',
          900: '#800000',
        },
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#2D6B27',
          600: '#266222',
          700: '#1f581d',
          800: '#184f18',
          900: '#124613',
        },
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'bold': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        }
      },
      boxShadow: {
        'tntj': '0 4px 20px -2px rgba(230, 0, 0, 0.1)',
        'card': '0 4px 12px -2px rgba(0, 0, 0, 0.08)',
        'hover': '0 8px 25px -5px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}