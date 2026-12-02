/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary colors dari SVG
        primary: {
          50: '#EEF0FF',
          100: '#E0E3FF',
          200: '#C7CCFF',
          300: '#A5ACFF',
          400: '#8187FF',
          500: '#6269FF',
          600: '#4F5DFF', // Main primary dari SVG
          700: '#3D44F5',
          800: '#3137DB',
          900: '#2C32C1',
          DEFAULT: '#4F5DFF',
          dark: '#3D44F5',
          light: '#EEF0FF',
        },
        // Semantic colors
        success: {
          DEFAULT: '#10B981',
          light: '#D1FAE5',
          dark: '#065F46',
        },
        warning: {
          DEFAULT: '#F59E0B',
          light: '#FEF3C7',
          dark: '#92400E',
        },
        danger: {
          DEFAULT: '#EF4444',
          light: '#FEE2E2',
          dark: '#991B1B',
        },
        info: {
          DEFAULT: '#3B82F6',
          light: '#DBEAFE',
        },
        // Neutral colors
        background: '#FAFBFC',
        surface: '#FFFFFF',
        line: '#E5E7EB',
        muted: '#9CA3AF',
        ink: '#1F2937',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 1px 3px 0 rgb(0 0 0 / 0.05)',
        'card': '0 4px 6px -1px rgb(0 0 0 / 0.1)',
      },
    },
  },
  plugins: [],
}
