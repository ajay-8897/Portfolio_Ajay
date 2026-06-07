export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0F172A',
        primary: '#38BDF8',
        secondary: '#818CF8',
        accent: '#22C55E',
        surface: 'rgba(15, 23, 42, 0.9)',
        glow: '#38bdf8',
      },
      boxShadow: {
        soft: '0 24px 80px rgba(15, 23, 42, 0.35)',
        glow: '0 0 80px rgba(56, 189, 248, 0.15)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
