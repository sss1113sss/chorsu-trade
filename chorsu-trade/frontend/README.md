# Chorsu Trade — Frontend

Standalone Vite + React version of the Chorsu Trade marketplace UI. This is the
same component that runs as a Claude.ai artifact, packaged so it can run entirely
on your own machine, outside Claude.

## Quick start

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually **http://localhost:5173**) in your browser.

## Connecting to the backend

The app talks to the Chorsu Trade backend over HTTP. By default it's set to
`http://localhost:4000/api`, which matches the backend's default port — so if
you're running both on the same machine with the backend's defaults, it should
connect automatically.

If your backend runs on a different address, click the **gear icon (⚙)** in the
site header once the page loads, enter the correct API URL, and save. No restart
needed — it reconnects immediately.

A green dot next to the gear icon means it's connected; red means it can't reach
the backend (check that `npm start` is running in the backend project, and that
the address matches).

## Demo accounts

Seeded by the backend on first run:

```
Vendor:  vendor@chorsutrade.uz / demo1234   (owns supplier "Chorsu Fresh Co")
```

Buyers can register a new account directly from the site (no seed data needed —
guest checkout also works without registering).

## About `storagePolyfill.js`

The component was originally built for Claude.ai's artifact runtime, which
provides a small persistent `window.storage` API (used here for the shopping
cart, saved API address, and login session). That API doesn't exist in a regular
browser, so `src/storagePolyfill.js` re-implements the same interface on top of
plain `localStorage`. You don't need to touch this file — it's loaded
automatically before the app renders.

## Building for production

```bash
npm run build    # outputs to dist/
npm run preview  # serve the production build locally to sanity-check it
```

`dist/` is a static site — deploy it anywhere that serves static files (Netlify,
Vercel, Nginx, etc.), and point it at your deployed backend via the gear icon (or
by changing `DEFAULT_API_BASE` in `src/HorecaMarketplace.jsx` before building, if
you'd rather bake in the address).
