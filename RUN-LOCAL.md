# Run Classroom Desktop locally

This project serves the desktop, Ultraviolet, Bare-Mux, Epoxy Transport, and Wisp endpoints from the same local Node.js server. The browser-side scripts use local paths; they do not load proxy libraries from a CDN.

## Requirements

- Node.js 18 or newer
- npm
- `xdg-open` (optional; only used to open the browser automatically on Linux)

## First-time setup

Open a terminal in this folder and run:

```bash
npm install --no-audit --no-fund
```

This downloads the Node packages once. The runtime assets are then served locally from this machine. A completely offline first-time install requires the npm packages to already be present in npm's cache or supplied separately.

## Start

From this folder, run:

```bash
node start.js
```

To stop it, press Ctrl+C. If the browser does not open automatically, visit `http://127.0.0.1:3000/`.

## Enable proxy browsing

Network access is OFF by default. Open Settings in the desktop and enable the network option. Reload the page, then try the in-page browser.

## Troubleshooting

- If port 3000 is busy, run `PORT=3001 node start.js` and open `http://127.0.0.1:3001/`.
- If the page says the proxy could not start, open the browser developer console and inspect the first error logged as `Proxy initialization failed`.
- The proxy server binds to `127.0.0.1` only; it is not exposed to the local network.
