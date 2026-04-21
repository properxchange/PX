import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#07070f',
        surface: '#0f0f1e',
        'surface-2': '#16162a',
        'surface-3': '#1e1e36',
        border: '#2a2a45',
        'border-light': '#3a3a5c',
        primary: {
          DEFAULT: '#7c3aed',
          light: '#9461f5',
          dark: '#5b21b6',
        },
        accent: {
          DEFAULT: '#0d9488',
          light: '#14b8a8',
          dark: '#0f766e',
        },
        text: {
          DEFAULT: '#e2e8f0',
          muted: '#8892a4',
          subtle: '#4a5568',
        },
        delta: '#6366f1',
        theta: '#8b5cf6',
        alpha: '#06b6d4',
        beta: '#10b981',
        gamma: '#f59e0b',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wave': 'wave 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        wave: {
          '0%, 100%': { transform: 'scaleY(0.5)' },
          '50%': { transform: 'scaleY(1.5)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(124, 58, 237, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(124, 58, 237, 0.8), 0 0 40px rgba(124, 58, 237, 0.4)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'radial-gradient(ellipse at 50% 0%, rgba(124, 58, 237, 0.15) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
}

export default config
