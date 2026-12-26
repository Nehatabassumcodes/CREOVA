/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        creova: {
          lavender: '#A78BFA',
          'lavender-soft': '#EDE9FE',
          purple: '#8B5CF6',
          pink: '#F9A8D4',
          'pink-soft': '#FCE7F3',
          blue: '#BAE6FD',
          'blue-soft': '#E0F2FE',
          peach: '#FDBA74',
          'peach-soft': '#FFEDD5',
          cream: '#FFFBF5',
          surface: '#FFFFFF',
          ink: '#1E1B2E',
          muted: '#64607A',
          border: 'rgba(139, 92, 246, 0.14)',
        },
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      boxShadow: {
        glass: '0 12px 40px -12px rgba(139, 92, 246, 0.14), 0 4px 12px -4px rgba(30, 27, 46, 0.05)',
        glow: '0 10px 30px -8px rgba(139, 92, 246, 0.45)',
        soft: '0 8px 24px -10px rgba(30, 27, 46, 0.08)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(2deg)' },
        },
        floatDelayed: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-8px) rotate(-2deg)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'float-delayed': 'floatDelayed 7s ease-in-out 1.2s infinite',
      },
    },
  },
  plugins: [],
};
