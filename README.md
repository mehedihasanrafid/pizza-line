# Pizza Line — client presentation

A client-specific React + TypeScript demonstration by UddoktaSohayok. The design is based on Pizza Line's supplied logo, black/amber printed menu, restaurant photographs and listing details. The standalone file includes all assets; open it in a browser. Use fictional contact information during the demo; no requests are transmitted.

## Development

```sh
npm install
npm run dev
npm run build
```

- `src/config.ts`: typed menu, variants, prices, restaurant contact and business metadata.
- `src/assets.ts`: embedded compressed images derived from supplied photos.
- `assets/`: individual image files for replacement or optimization.
- `src/App.tsx`: public views, menu search/filtering, detail modal, cart, checkout, tracking, reservations and admin demonstration.
- `src/styles.css`: responsive theme and design tokens.
- `tests/smoke_browser.py`: Playwright smoke test for standalone preview (Python Playwright and Chromium required).
- `vendor/`, `legacy-hooks.js`, `build-offline.cjs`: compatibility build for offline demo. Modern source uses native React hooks.

To regenerate the standalone HTML: `npm run offline` after dependencies are installed. The standalone was tested directly in Chromium. The modern Vite production build and TypeScript compiler checks were not performed.
