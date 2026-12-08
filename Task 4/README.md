# Task 4 — Forma storefront

Forma is a responsive React storefront powered by the FakeStoreAPI product catalog. Product data includes titles, prices, categories, images, and ratings; the catalog is requested from `/products` when the app loads.

## Run locally

```bash
cd "Task 4"
npm install
npm run dev
```

Open the Vite URL shown in the terminal. The product catalog needs an internet connection. Cart data is stored in this browser under `forma.cart.v1` and remains available after a reload.

## Store features

- Electronics, Jewelry, and combined Men’s/Women’s Clothing category filters
- Product search across titles, descriptions, and categories
- Product cards with ratings, prices, and popularity badges
- Persistent cart with add, remove, and quantity controls
- Subtotal, 8.25% estimated tax, $5.95 shipping, and free shipping at $75
- Simulated checkout modal and order confirmation; no payment is processed
- Responsive product grid, loading skeletons, and API error handling

## Checks

```bash
npm run build
npm run lint
```
