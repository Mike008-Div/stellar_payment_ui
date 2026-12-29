# Module 5: Theming, Demo & DX (`module:theming-dx`)

## Owned Files

- `src/components/ThemeProvider.jsx` — React context (`ThemeProvider`, `useTheme`) setting `data-stellar-theme` and optional inline CSS custom properties (`customTheme`).
- `src/styles.css` — CSS custom properties (`--stellar-*`), light/dark theme tokens, skeleton shimmer animations, and `.stellar-ui-*` component classes.
- `demo/` — Standalone Vite + React 18 showcase app (`demo/src/App.jsx`) aliasing `"stellar-payment-ui"` to `../src/index.js`.
- `docs/**`, `scripts/**`, `.github/**`, `.devcontainer/**`.

## Running the Demo Locally

```bash
npm run demo:dev     # Starts Vite on http://localhost:5173
npm run demo:build   # Verifies production bundle output
```

## Theme Tokens (`src/styles.css`)

`ThemeProvider` applies `data-stellar-theme="dark"` or `"light"` on `.stellar-ui-theme-root`. Pass `customTheme={{ "--stellar-accent": "#8b5cf6" }}` to override individual CSS variables without rewriting component CSS.

`ThemeProvider` behaviour (the `data-stellar-theme` attribute, inline `customTheme` variables, `className` forwarding and the `useTheme()` context) is covered by `src/components/__tests__/ThemeProvider.test.jsx`. Run it alone with `npx vitest run src/components/__tests__/ThemeProvider.test.jsx`.
