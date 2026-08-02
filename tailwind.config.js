/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // White base, one gold accent. Nothing else competes.
        paper: {
          DEFAULT: '#FFFFFF',
          soft: '#F7F5F1',
          line: '#E6E1D7',
          mute: '#CFC8B8',
        },
        ink: {
          DEFAULT: '#12110F',
          dim: '#63605A',
        },
        // `gold` fills (always with ink on top). `gold-deep` is the only gold
        // used for text on white — it clears 4.5:1 contrast, the bright one doesn't.
        gold: {
          DEFAULT: '#C8A02C',
          deep: '#8A6B14',
          soft: '#F3EAD0',
        },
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
