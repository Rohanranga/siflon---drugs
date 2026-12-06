// PostCSS configuration — Phase 5 fix (P5-01)
//
// The project uses Tailwind CSS v4 (@import "tailwindcss" in
// src/styles/globals.css). The @tailwindcss/postcss plugin is a devDependency
// but was never registered in a PostCSS config, so `next build` bundled
// globals.css as raw source: zero Tailwind utilities were generated and the
// @theme/@apply/@tailwind directives were emitted literally into the shipped
// .next/static/css/*.css (unparseable by browsers). Adding this file wires the
// plugin in so the design-system CSS compiles.
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
