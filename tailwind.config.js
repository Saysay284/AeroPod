/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./*.js"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cyber: {
          black: '#0A0A0C',
          card: '#121215',
          border: 'rgba(255, 255, 255, 0.08)',
          neon: '#00F5D4',
          'neon-glow': 'rgba(0, 245, 212, 0.25)',
          muted: '#8E8E93',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};