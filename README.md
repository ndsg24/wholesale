# Wholesale storefront

An independent Next.js storefront with the Wholesale art direction. The demo includes a localized catalog, a cart and a simulated checkout. Spanish, English and Portuguese have separate static routes. The cover and catalog work without JavaScript.

[Open the live demo](https://ndsg24.github.io/wholesale/)

## Run locally

Use Node 22.18 or later and npm 10 or later. Run `npm ci` and `npm run dev`, then open http://localhost:3000. Use `npm run check` for formatting, linting, type checks, architecture checks and domain tests.

## Adapt the design

- `apps/wholesale` owns the Next.js routes, landing composition, hero and responsive styles. Edit `app/theme.css` for the brand accent, background and text colors in both themes. The cover and responsive art direction live under `app/cover`.
- `packages/storefront` contains the shared UI, localized resources, features, widgets, views, and browser adapters. Its public assets are exposed through the app's public directory.
- `packages/commerce` contains the domain and application logic. Its tests run independently of React and Next.js.

Start a new client repository with **Use this template**. To integrate into an existing npm monorepo, copy the app under `apps/`, bring both packages under `packages/` (or reconcile them with their existing versions), and adapt the shared TypeScript and Next.js workspace configuration. Keep a single dependency lockfile at the root and verify with `npm run check`. Replace the demo content, contact details, photos and logos for the new client.

The editorial gallery uses product photography by default. Set an optional Instagram reel ID on an entry in `packages/storefront/src/widgets/editorial/editorial-media.ts` to enable embedded playback for that entry. Pickup details are illustrative and inquiries stay in the demo.

## GitHub Pages

Choose **Settings → Pages → Source → GitHub Actions**. A push to `main` exports the three languages, checks the storefront at mobile, desktop and ultrawide sizes, and publishes the verified build. The project URL prefix follows the repository name on GitHub.

Run `npm run build:pages`, install Chromium with `npx playwright install chromium --only-shell`, then run `npm run test:pages`. For a local static preview run `npm run preview:pages` and open http://127.0.0.1:4173/wholesale/. This demo uses sample inventory and does not process payments.
