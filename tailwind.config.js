/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B2341',
          dark: '#07172C',
          light: '#13345C',
        },
        emerald: {
          DEFAULT: '#087F5B',
          dark: '#066347',
          light: '#E6F4EF',
        },
        gold: {
          DEFAULT: '#D4A853',
          dark: '#B68A35',
          light: '#FBF4E4',
        },
        surface: '#F8FAFC',
        ink: '#172B4D',
        muted: '#52607A',
        line: '#E2E8F0',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', '"Noto Sans Telugu"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Inter"', '"Noto Sans Telugu"', 'system-ui', '-apple-system', 'sans-serif'],
        telugu: ['"Noto Sans Telugu"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 1px 2px 0 rgba(11, 35, 65, 0.05)',
        card: '0 4px 16px -4px rgba(11, 35, 65, 0.06), 0 2px 6px -2px rgba(11, 35, 65, 0.04)',
        elevated: '0 12px 32px -8px rgba(11, 35, 65, 0.12), 0 4px 12px -4px rgba(11, 35, 65, 0.06)',
      },
      borderWidth: {
        3: '3px',
      },
    },
  },
  plugins: [],
};
