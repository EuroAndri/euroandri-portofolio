/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#050505',
        panel: '#0f0f12',
        accent: '#22d3ee',
      },
      boxShadow: {
        glow: '0 0 40px -12px rgba(34, 211, 238, 0.45)',
      },
    },
  },
  plugins: [],
};
