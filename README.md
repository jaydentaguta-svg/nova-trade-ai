# NOVA TRADE AI

AI-assisted, multi-broker trading terminal for web and Android.

## Current status — Foundation 0.1.0

This repository currently contains the responsive frontend foundation:
- Responsive React + TypeScript dashboard
- Candlestick chart component (illustrative sample data only)
- Market watch and instrument selection
- Manual order-ticket interface in demo-preview mode
- AI analyst placeholder
- Broker connection placeholder

**No live market feed, broker authentication, order routing, or AI-generated trading signals are connected yet.** The demo quotes and candles are illustrative and must not be used to make trading decisions.

## Android installation and web deployment

The project now includes a basic installable PWA manifest, app icon, service worker app-shell cache, and SPA fallback for static hosting. Once deployed over HTTPS, open the site in Chrome on Android and use **Install app** or **Add to Home screen**. Offline support is limited to the cached app shell; market data, broker services, and AI features require a network and are not implemented yet.

For Cloudflare Pages, connect this GitHub repository and use build command `npm run build` with output directory `dist`. No Cloudflare account is connected to this workspace, so deployment has not been performed.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Planned milestones

1. Validate the frontend build and responsive behaviour.
2. Add secure backend authentication and account storage.
3. Implement an approved MT5 integration bridge, beginning with demo accounts.
4. Add verified market data and explainable AI analysis.
5. Add risk controls, order confirmation, audit logs and testing before any live trading.

Never put broker passwords, API secrets, or private keys in frontend code or commit them to Git.
