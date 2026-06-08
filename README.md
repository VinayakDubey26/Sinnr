# SINNR

Underground fashion ecommerce launch site for **SINNR** — Drop 001 coming soon.

## Stack

- React + Vite
- Tailwind CSS v4
- Framer Motion
- React Router

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  assets/          # Brand assets (replace sinnr-logo.svg with your original)
  components/      # Reusable UI components
  data/
    products.js    # Product catalog (Shopify-ready shape)
  pages/           # Route pages
```

## Shopify integration (future)

Products in `src/data/products.js` use fields aligned with headless Shopify:

- `id`, `title`, `slug` / `handle`, `price`, `images`, `description`, `sizes`, `status`

When ready, swap the static catalog for Storefront API queries and enable cart/checkout.

## Brand logo

Replace `src/assets/sinnr-logo.svg` with your original red SINNR logo. Red is reserved for the logo only — the UI stays black and white.

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/shop` | Shop |
| `/shop/:slug` | Product detail |
| `/about` | About / Manifesto |
| `/cart` | Cart (coming soon) |
| `/notify` | Drop launch signup |
