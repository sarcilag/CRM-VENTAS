/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'Cambria', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: {
          DEFAULT: '#F7F5F0',
          surface: '#EFECE5',
          card: '#FFFFFF',
          border: '#E2DDD4',
        },
        obsidian: {
          DEFAULT: '#09090B',
          card: '#111114',
          surface: '#18181D',
          border: '#222228',
        },
        ink: {
          DEFAULT: '#121214',
          muted: '#575761',
          light: '#F4F3EF',
          lightMuted: '#9898A2',
        },
        vermilion: {
          DEFAULT: '#D94A1E',
          hover: '#BF3E16',
          dark: '#F26430',
          darkHover: '#FF7847',
        },
        signal: {
          emerald: '#0F766E',
          emeraldDark: '#2DD4BF',
          amber: '#B45309',
          amberDark: '#F59E0B',
          rose: '#BE123C',
          roseDark: '#FB7185',
        },
      },
    },
  },
  plugins: [],
}
