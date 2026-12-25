# Changes

## 2026-12-15 — Initial Astro website

- Set up an Astro static site with Tailwind CSS and AOS dependencies, plus `dev`, `build`, and `preview` scripts.
- Added a responsive LemonCapitals visual system, logo and favicon, shared navigation, mobile menu, cookie consent banner, footer, and reusable CTA.
- Built the home page with hero, trading path tabs, market cards, platform section, live UTC clock, account cards and comparison table, guide form, onboarding steps, trust cards, and FAQ.
- Added `/markets` with searchable, tabbed instrument listings and a `/markets/eur-usd` instrument detail page.
- Added front-end `/signup` and `/login` forms with email and password validation feedback.
- Copied the supplied hero and guide cover reference crops into `public/images` for use as visual assets.
- Added responsive layouts for phone, tablet, and desktop widths.

## Run locally

```sh
bun install
bun run dev
```

Create a production build with `bun run build` and preview it with `bun run preview`.

## Implementation notes

- Broker-specific regulatory fields, contact details, deposits, commissions, and maximum leverage remain clearly marked as placeholders because the design brief does not provide verified values.
- Market prices and instrument data are illustrative demo content, not live quotes. Chart areas are styled placeholders; a TradingView integration needs a configured provider/widget.
- The reference pack provides low-resolution crops, so the supplied hero and guide images are used as interim artwork.
