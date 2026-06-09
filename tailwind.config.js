/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#030712', // slate-950
          dark: '#080e1a', // Custom deep dark space
          darker: '#02040a',
          cyan: '#06b6d4', // cyan-500
          neonCyan: '#00ffff',
          emerald: '#10b981', // emerald-500
          neonGreen: '#10b981',
          blue: '#3b82f6', // blue-500
          neonBlue: '#2563eb',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'neon-cyan': '0 0 10px rgba(6, 182, 212, 0.4), 0 0 20px rgba(6, 182, 212, 0.15)',
        'neon-green': '0 0 10px rgba(16, 185, 129, 0.4), 0 0 20px rgba(16, 185, 129, 0.15)',
        'neon-blue': '0 0 10px rgba(59, 130, 246, 0.4), 0 0 20px rgba(59, 130, 246, 0.15)',
      },
      backgroundImage: {
        'grid-pattern': "radial-gradient(circle, rgba(6, 182, 212, 0.07) 1px, transparent 1px)",
      }
    },
  },
  plugins: [],
}
