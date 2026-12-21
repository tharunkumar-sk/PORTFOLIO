/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#050814',
        midnight: '#0b1024',
        cyanGlow: '#22d3ee',
        violetGlow: '#8b5cf6',
        crisp: '#f8fafc',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'neon-cyan': '0 20px 50px -12px rgba(34, 211, 238, 0.35)',
        'neon-violet': '0 20px 50px -12px rgba(139, 92, 246, 0.4)',
        'card-3d': '0 25px 60px -15px rgba(5, 8, 20, 0.35)',
      },
    },
  },
  plugins: [],
}
