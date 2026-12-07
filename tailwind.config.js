/** @type {import('tailwindcss').Config} */
// "Circuit board" palette: solder-mask green, gold contact pads, silkscreen white.
const palette = {
  ink: '#06120D',     // page background (deep solder mask)
  board: '#0C2118',   // raised surfaces
  line: '#1D3A2D',    // borders and traces
  gold: '#E9C46A',    // primary accent (contact pads)
  trace: '#5FB98A',   // secondary accent (copper-on-green traces)
  silk: '#EEF1EA',    // primary text (silkscreen)
  muted: '#A3B5AA',   // secondary text
  dim: '#7E9488',     // tertiary text, meta
};

export default {
  content: ['./index.html', './index.tsx', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        display: ['Archivo', '"IBM Plex Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ...palette,
        // Legacy names kept so any untouched markup still maps onto the new palette.
        neon: { cyan: palette.gold, magenta: palette.trace, purple: palette.trace },
        bg: { dark: palette.ink, card: palette.board },
      },
      maxWidth: {
        prose: '68ch',
      },
    },
  },
  plugins: [],
};
