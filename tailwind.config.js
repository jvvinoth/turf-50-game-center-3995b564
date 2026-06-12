/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF4D00',
        secondary: '#00E5FF',
        accent: '#39FF14',
        background: '#0A0A0A',
        surface: '#1A1A1A',
        border: '#2A2A2A',
        text: '#F1F1EE',
        'text-muted': '#888888',
        warning: '#FFB800',
      },
      fontFamily: {
        display: ['"Black Ops One"', 'system-ui', 'sans-serif'],
        body: ['Rajdhani', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.1em',
      },
      transitionDuration: {
        '600': '600ms',
      },
    },
  },
  plugins: [],
}
