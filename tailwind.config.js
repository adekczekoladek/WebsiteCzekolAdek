/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        bg: '#090909',
        surface: '#111111',
        surface2: '#161616',
        line: '#242424',
        muted: '#737373',
        loss: '#FF3B30',
        gain: '#00C853',
      },
    },
  },
  plugins: [],
};