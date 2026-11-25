# Maison Sheba — Asset Naming, Security & Future Shopify / CRM Guide

> This document lives outside `dist/` so it is never publicly served on Vercel.

---

## 1. Asset Collection & Naming Convention

All live website assets are stored in `dist/assets/` using lowercase kebab-case, zero-padded indices, and product-handle prefixes. Prefixing every file with its Shopify product handle guarantees **zero filename collisions** when uploading to Shopify Files / Media Library or a CRM/DAM (which flatten folders).

```text
dist/assets/
├── brand/
│   └── banners/
│       ├── sheba-hero-wide.jpg
│       ├── sheba-hero-portrait.jpg
│       ├── sheba-hero-portrait-alt.jpg
│       └── sheba-shelf-wide.jpg
└── products/
    └── <handle>/                  # Matches Shopify product handle
        ├── images/
        │   ├── <handle>-bottle-hero.jpg
        │   ├── <handle>-bottle-reflection.jpg
        │   ├── <handle>-bottle-spices.jpg
        │   ├── <handle>-box-outer-studio.jpg
        │   ├── <handle>-box-outer-scene.jpg
        │   ├── <handle>-box-inner-studio.jpg
        │   ├── <handle>-box-inner-scene.jpg
        │   ├── <handle>-box-open-studio.jpg
        │   ├── <handle>-box-open-scene.jpg
        │   ├── <handle>-muse-portrait.jpg
        │   ├── <handle>-muse-sheet.jpg
        │   ├── <handle>-symbol.png
        │   ├── <handle>-symbol-scene.jpg
        │   ├── <handle>-totem-sprite.png
        │   ├── <handle>-totem-scene.jpg
        │   ├── <handle>-totem-alt.png
        │   ├── <handle>-note-01.png .. note-03.png
        │   ├── <handle>-env-00.jpg .. env-04.jpg
        │   ├── <handle>-editorial-01.jpg .. editorial-02.jpg
        │   └── <handle>-campaign-01.jpg .. campaign-08.jpg
        └── media/
            └── <handle>-film-01.mp4
```

### Product Registry (Shopify & CRM Mapping)

| Chapter | Product Name | Handle (`slug` / `handle`) | SKU | Collection | CRM Waitlist Tag |
|---|---|---|---|---|---|
| I | Intrigue Pink | `intrigue-pink` | `SHB-EDP-100-INT` | `signature-collection` | `waitlist-intrigue-pink` |
| II | Dynasty Green | `dynasty-green` | `SHB-EDP-100-DYN` | `signature-collection` | `waitlist-dynasty-green` |
| III | Intense Gold | `intense-gold` | `SHB-EDP-100-INS` | `signature-collection` | `waitlist-intense-gold` |
| IV | Enigma Peach | `enigma-peach` | `SHB-EDP-100-ENG` | `signature-collection` | `waitlist-enigma-peach` |

---

## 2. Security Controls Enabled

Configured in `vercel.json` and client scripts:

- **Strict Content Security Policy (CSP):** `script-src 'self'` blocks all inline scripts and `eval()`, preventing XSS injection. Only Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`) are permitted externally.
- **Asset Hotlink Protection:** `Cross-Origin-Resource-Policy: same-origin` on `/assets/(.*)` prevents third-party websites from embedding your product images and campaign films.
- **Clickjacking & MIME Sniffing Protection:** `X-Frame-Options: DENY`, `frame-ancestors 'none'`, and `X-Content-Type-Options: nosniff`.
- **Transport & Privacy:** `Strict-Transport-Security` (HSTS 2 years with preload), `Referrer-Policy: strict-origin-when-cross-origin`, and restrictive `Permissions-Policy`.
- **Secret Hygiene:** `.gitignore` blocks `.env` and `.env.*` files so future Shopify Storefront tokens or CRM API keys are never committed to GitHub.
- **Lead Form Validation & Cooldown:** `SHEBA_ARCHIVE.submitLead()` validates email syntax and applies a 5-second rate limit per client.

---

## 3. Connecting Shopify & CRM in the Future

### Shopify Storefront
1. Create the 4 products in Shopify using the exact **Handles** and **SKUs** in the table above.
2. Fill in `commerce.productId`, `commerce.variantId`, and `commerce.availableForSale` in `dist/data.js` (or fetch them dynamically from a server-side Vercel Function `/api/catalog`).
3. If you move media to Shopify CDN later, set `assetBaseUrl` in `dist/data.js` and add `https://cdn.shopify.com` to `img-src` / `media-src` in `vercel.json`.
4. Never place Shopify Admin API tokens in `dist/` — store them in **Vercel Environment Variables** and call Shopify from `/api/*` Vercel Functions.

### CRM (Klaviyo, HubSpot, Brevo, etc.)
1. Create a Vercel Function (e.g. `api/leads.js`) that reads your CRM API key from `process.env.CRM_API_KEY`.
2. In `dist/data.js`, set:
   ```js
   crm: {
     enabled: true,
     provider: 'klaviyo', // or 'hubspot'
     endpoint: '/api/leads',
   }
   ```
3. Both the **Restock Waitlist** modal and the **Footer Newsletter** form already route through `SHEBA_ARCHIVE.submitLead()`, sending `{ type, email, currency, sku, handle, crmTag, submittedAt }`.
