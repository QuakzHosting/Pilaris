/** Tailwind build config for the static Pilaris landing site.
 *  Build: npx tailwindcss -c tailwind.config.js -i assets/tailwind.input.css -o assets/site.css --minify
 */
module.exports = {
  content: ['./*.html', './*/index.html', './guides/*/index.html'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        obsidian: '#07080A',
        surface: '#0F1115',
        ink: '#F9FAFB',
      },
    },
  },
  plugins: [],
};
