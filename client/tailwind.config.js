/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Primary palette from SVG design
        primary: {
          DEFAULT: '#4F46E5', // Indigo/Blue from design
          dark: '#4338CA',
          light: '#6366F1',
          50: '#EEF2FF',
          100: '#E0E7FF',
        },
        // Neutral colors
        ink: {
          DEFAULT: '#1E293B', // Dark blue-gray text
          light: '#475569',
          lighter: '#64748B',
        },
        paper: '#FFFFFF',
        background: '#F8FAFC', // Light background
        line: '#E2E8F0',
        muted: '#94A3B8',
        
        // Semantic colors
        success: { 
          DEFAULT: '#10B981', 
          light: '#D1FAE5',
          dark: '#059669',
        },
        warning: { 
          DEFAULT: '#F59E0B', 
          light: '#FEF3C7',
          dark: '#D97706',
        },
        danger: { 
          DEFAULT: '#EF4444', 
          light: '#FEE2E2',
          dark: '#DC2626',
        },
        info: {
          DEFAULT: '#3B82F6',
          light: '#DBEAFE',
        },
        
        // Health status colors (for BP categories)
        health: {
          normal: '#10B981', // green
          prehypertension: '#FBBF24', // yellow
          stage1: '#F59E0B', // orange
          stage2: '#EF4444', // red
          crisis: '#991B1B', // dark red
        }
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['3rem', { lineHeight: '1.2', fontWeight: '700' }],
        'display': ['2.5rem', { lineHeight: '1.2', fontWeight: '700' }],
        'heading-xl': ['2rem', { lineHeight: '1.3', fontWeight: '600' }],
        'heading-lg': ['1.5rem', { lineHeight: '1.4', fontWeight: '600' }],
        'heading': ['1.25rem', { lineHeight: '1.5', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],
        'body': ['1rem', { lineHeight: '1.6' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5' }],
        'caption': ['0.75rem', { lineHeight: '1.4' }],
      },
      boxShadow: {
        'soft': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'hover': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        'card': '12px',
        'button': '8px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      }
    },
  },
  plugins: [],
};
