/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Off-black base, one bright accent. Nothing else competes.
        ink: {
          DEFAULT: '#0A0A0B',
          soft: '#101012',
          line: '#1C1C1F',
          mute: '#2A2A2E',
        },
        bone: {
          DEFAULT: '#F2F0EC',
          dim: '#8B8B90',
        },
        acid: '#CCFF02',
      },
      fontFamily: {
        display: ['Archivo', 'Helvetica Neue', 'Arial', 'sans-serif'],
        sans: ['Archivo', 'Helvetica Neue', 'Arial', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.055em',
        wider2: '0.22em',
      },
      maxWidth: {
        grid: '1440px',
      },
    },
  },
  plugins: [],
}
