/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", 'sans-serif'],
        mono: ["'JetBrains Mono'", 'monospace'],
      },
      keyframes: {
        'fade-up': {
          '0%':   { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%':      { opacity: 0 },
        },
        pulse_dot: {
          '0%, 80%, 100%': { transform: 'scale(0.6)', opacity: 0.4 },
          '40%':           { transform: 'scale(1)',   opacity: 1 },
        },
      },
      animation: {
        'fade-up':  'fade-up 0.3s ease forwards',
        blink:      'blink 1s step-end infinite',
        pulse_dot:  'pulse_dot 1.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
