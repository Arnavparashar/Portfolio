/** @type {import('tailwindcss').Config} */

// Colors live as RGB channels in styles/globals.css (:root) so that
// opacity modifiers like `bg-accent/10` work.
const channel = (name) => `rgb(var(--${name}-rgb) / <alpha-value>)`;

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: channel('bg'),                     // #1F1F1F flat charcoal
        surface: channel('surface'),           // #262626
        line: channel('line'),                 // #333333 dividers
        'line-strong': channel('line-strong'), // #555555 interactive outlines
        fg: channel('fg'),                     // #ECE8E1 warm off-white
        muted: channel('muted'),               // #8A8A8A body secondary
        dim: channel('dim'),                   // #A8A29A warm headline grey
        accent: channel('accent'),             // #E4572E
        'on-accent': channel('on-accent')      // #000000 small text on accent
      },
      fontFamily: {
        sans: ['var(--font-body)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      // Sharp corners site-wide: every radius step is 2px. Only `full`
      // (true circles: hero circle, badge) stays round.
      borderRadius: {
        sm: '2px',
        DEFAULT: '2px',
        md: '2px',
        lg: '2px',
        xl: '2px',
        '2xl': '2px',
        '3xl': '2px'
      },
      maxWidth: {
        site: '1200px'
      },
      spacing: {
        section: '120px',
        'section-sm': '72px'
      }
    }
  },
  plugins: []
};
