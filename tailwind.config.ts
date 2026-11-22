import type { Config } from 'tailwindcss';

/**
 * Flutter-edition design tokens.
 *
 * A light, "inspector" look: off-white paper with a faint dot grid, navy ink,
 * and the two Flutter blues: `blue` for structure (connectors, highlights)
 * and `sky` for the marker under a highlighted word. Content is drawn as
 * trees, rails and rules rather than boxed cards, so it reads differently from
 * the dark Android and iOS editions at a glance.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        fl: {
          // Paper
          paper: '#F6F8FB', // canvas
          panel: '#FFFFFF', // code editor, raised surfaces
          tint: '#EAF2FB', // soft blue wash (selected rows, tags)
          grid: '#D5DFEB', // dot grid

          // Ink (navy family)
          navy: '#042B59', // Flutter navy: titles
          ink: '#0D2340', // body text
          ink2: '#3D5170', // secondary text
          ink3: '#6A7C95', // tertiary text, labels
          line: '#B9CADF', // connectors, rules
          hair: '#DCE5EF', // hairlines

          // Flutter blues
          blue: '#0468D7', // primary accent: structure, highlighted words
          dart: '#0175C2', // types in code
          sky: '#13B9FD', // marker, glow
          skySoft: '#CDEFFE', // marker fill

          // Semantic
          coral: '#D9434E', // traps, "before"
          amber: '#B7791F', // consequences, warnings
          green: '#14855C', // fixes, "after"
          violet: '#6E56CF', // a fourth series colour
        },
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        display: ['68px', { lineHeight: '1.02', fontWeight: '800', letterSpacing: '-0.03em' }],
        subtitle: ['28px', { lineHeight: '1.32', fontWeight: '500', letterSpacing: '-0.01em' }],
        lead: ['28px', { lineHeight: '1.4', fontWeight: '600' }],
        body: ['25px', { lineHeight: '1.42', fontWeight: '500' }],
        small: ['21px', { lineHeight: '1.38', fontWeight: '500' }],
        label: ['18px', { lineHeight: '1.2', fontWeight: '700', letterSpacing: '0.14em' }],
        quote: ['31px', { lineHeight: '1.3', fontWeight: '700', letterSpacing: '-0.01em' }],
      },
    },
  },
  plugins: [],
} satisfies Config;
