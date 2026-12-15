/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'panel-highest': '#32343d',
        'accent-strong': '#2563eb',
        'on-accent-strong': '#eeefff',
      },
      fontFamily: {
        workspace: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        heading: ['"Red Hat Text"', 'system-ui', 'sans-serif'],
        telemetry: ['"Red Hat Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        'gradient-diagonal': {
          '0%, 100%': { backgroundPosition: '0% 0%' },
          '50%': { backgroundPosition: '100% 100%' },
        },
        'panel-enter': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'login-border-orbit': {
          from: { '--login-border-angle': '135deg' },
          to: { '--login-border-angle': '495deg' },
        },
      },
      animation: {
        'gradient-diagonal': 'gradient-diagonal 18s ease-in-out infinite',
        'panel-enter': 'panel-enter 180ms cubic-bezier(0.2, 0, 0, 1)',
        'login-border-orbit': 'login-border-orbit 6s linear infinite',
      },
    },
  },
  plugins: [],
}
