# Maison Sheba — Headless Shopify IA, Backend Blueprint & Roadmap

> **Current Stack:** Static Storefront (`dist/`) · GitHub Version Control (`main`) · Vercel Deployment ([vercel.json](file:///d:/Khant/sheba-project/vercel.json))  
> **Target Architecture:** Headless Commerce Storefront + Vercel Serverless API Layer + Shopify (Catalog, Content/Metaobjects, Markets & Checkout)

---

## 1. Current Progress Audit (What You Have Already Built)

| Area | Status | What Is Live Today |
|---|---|---|
| **Brand & Luxury UI** | Done | Deep burgundy & antique gold editorial storefront ([index.html](file:///d:/Khant/sheba-project/dist/index.html), [product.html](file:///d:/Khant/sheba-project/dist/product.html), [style.css](file:///d:/Khant/sheba-project/dist/style.css)) |
| **Product Catalog (Static)** | Done | 4 Signature fragrances (`Intrigue Pink`, `Dynasty Green`, `Intense Gold`, `Enigma Peach`) with stories, olfactory acts, muses, totems, unboxing steps, and campaign films in [data.js](file:///d:/Khant/sheba-project/dist/data.js) |
| **Shopify-Ready Schema** | Done | Every product already has `handle`, `sku`, `collection`, `volumeMl`, `commerce` (`productId`, `variantId`, `availableForSale`), and `crm` (`listTag`, `segment`) |
| **Multi-Currency Display** | Done | Base `AED 489` with client-side conversion across 32 countries/currencies |
| **Media & Naming System** | Done | Collision-free kebab-case product handles (`<handle>-*`) ready for Shopify Files / CDN ([ASSETS_AND_INTEGRATION.md](file:///d:/Khant/sheba-project/ASSETS_AND_INTEGRATION.md)) |
| **Security & Hardening** | Done | Strict CSP, HSTS preload, `X-Frame-Options: DENY`, asset hotlink protection (`CORP: same-origin`), rate-limited waitlist forms |
| **Version Control & Deploy** | Done | GitHub repo (`Sheba_Perfume_Project`, `main` branch) + Vercel deployment pipeline |

---

## 2. Information Architecture (IA) for Headless Commerce

To support **For Her**, **For Him**, **Unisex**, and future product lines without losing the luxury editorial feel of Maison Sheba, separate **Shopping Navigation** (fast discovery) from **Editorial Worlds** (brand storytelling).

```mermaid
flowchart TD
    Home["Home (/)"] --> Shop["Shop (/collections)"]
    Home --> Worlds["Scent Worlds (/worlds)"]
    Home --> Finder["Scent Finder (/finder)"]
    Home --> Maison["The Maison (/maison)"]
    Home --> Utility["Cart Drawer & Account"]

    Shop --> All["All Fragrances (/collections/all)"]
    Shop --> ForHer["For Her (/collections/for-her)"]
    Shop --> ForHim["For Him (/collections/for-him)"]
    Shop --> Unisex["Unisex / Shared (/collections/unisex)"]
    Shop --> Sets["Discovery & Gift Sets (/collections/sets)"]
    Shop --> Notes["By Scent Family (/collections/oud, /citrus, /amber, /floral)"]

    All --> PDP["Product Detail Page (/products/:handle)"]
    ForHer --> PDP
    ForHim --> PDP
    Unisex --> PDP
    Sets --> PDP

    PDP --> Cart["Slide-Out Cart Drawer"]
    Cart --> Checkout["Shopify Hosted Checkout"]
    PDP --> Waitlist["Restock Waitlist (/api/leads)"]

    Worlds --> Chapters["Chapter I–IV Editorial Stories & Films"]
    Maison --> Story["Heritage, Craftsmanship, Ingredients"]
    Maison --> Support["Shipping, Returns, Contact, FAQ"]
    Utility --> Account["Customer Account / Order History"]
```

### Recommended Top-Level Navigation Structure
- **Left Nav:** `Shop` (mega-menu: *For Her*, *For Him*, *Unisex*, *Discovery Sets*, *All*) · `Collections` (*Signature Collection*, *Limited Editions*) · `Scent Worlds`
- **Center:** `SHEBA` wordmark
- **Right Nav:** `Scent Finder` · `Currency / Country` · `Search` · `Account` · `Bag (0)`

---

## 3. Headless System Architecture (Frontend ↔ Vercel ↔ Shopify)

```mermaid
flowchart LR
    User["Shopper Browser"] --> FE["Maison Sheba Storefront (Vercel)"]
    FE --> API["Vercel Serverless Functions (/api/*)"]
    API --> SF["Shopify Storefront GraphQL API"]
    API --> CRM["CRM / Email (Klaviyo or HubSpot)"]
    Admin["Your Team in Shopify Admin"] --> Shopify["Shopify Backend (Products, Collections, Metaobjects, Markets, Inventory)"]
    Shopify --> SF
    Shopify --> CDN["Shopify Media CDN"]
    CDN --> FE
    FE --> Checkout["Shopify Checkout (Payments, Tax, Shipping)"]
```

> [!IMPORTANT]
> Never put Shopify Admin API keys or CRM API keys inside `dist/`. Keep all secret tokens in **Vercel Environment Variables** and call them through `/api/*` serverless routes (or Next.js Server Components if you migrate the frontend).

---

## 4. What You Can Update in the Backend (Shopify + Vercel)

Once connected, your team will manage almost everything from **Shopify Admin** without editing code or redeploying:

### A. Product Categorization (Collections & Filters)
| Layer | Shopify Feature | Examples for Maison Sheba |
|---|---|---|
| **Primary Categories** | Automated / Manual Collections | `for-her`, `for-him`, `unisex`, `signature-collection`, `discovery-sets`, `gift-sets`, `new-arrivals` |
| **Faceted Filters** | Product Metafields (used by Shopify Search & Discovery) | **Gender:** Her / Him / Unisex · **Olfactory Family:** Gourmand, Citrus Aquatic, Oud & Amber, Smoky Incense · **Concentration:** Extrait / Eau de Parfum · **Occasion:** Day, Evening, Signature · **Intensity:** Light, Moderate, Intense |
| **Variants** | Shopify Product Variants | Bottle sizes (`10 ml Travel`, `50 ml`, `100 ml`, `Discovery Set 4×2 ml`) — each with its own SKU, price, and live stock |

### B. Rich Editorial Content (Replacing Hardcoded `dist/data.js`)
Instead of editing [data.js](file:///d:/Khant/sheba-project/dist/data.js) manually, map your luxury fields to **Shopify Product Metafields & Metaobjects**:

| Content Type | Current Location | Shopify Backend Field |
|---|---|---|
| Title, Price, SKU, Stock, Handle | `dist/data.js` | Native Shopify Product & Variant fields |
| Product Gallery & Bottle Photos | `dist/assets/products/*/images/` | Native Shopify Product Media (served via Shopify CDN) |
| Chapter Roman Numeral, Subtitle, Quote | `dist/data.js` (`roman`, `subtitle`, `storyQuote`) | Product Metafields (`custom.chapter_roman`, `custom.quote`, etc.) |
| 3 Olfactory Acts (Top / Heart / Base) | `dist/data.js` (`acts[]`) | Shopify **Metaobject** (`olfactory_act`) linked as a list on each product |
| Muse, Emblem/Symbol & Totem | `dist/data.js` (`muse`, `symbol`, `totem`) | Shopify **Metaobjects** (`muse`, `totem`) with image + lore text |
| Curiosity Carousel Video & Campaign Films | `dist/data.js` (`carouselVideo`, `films`) | Product File Metafields (`custom.curiosity_desktop_video`, `custom.curiosity_mobile_video`, `custom.campaign_films`) |
| Homepage Hero Banners & Announcements | `dist/index.html` & `dist/data.js` | Shopify **Metaobject** (`homepage_section`) so marketing can swap banners/promos anytime |
| FAQs & Unboxing Steps | `dist/data.js` (`unboxing[]`) & `product.js` | Shopify Metaobjects (`unboxing_step`, `faq_item`) |

### C. Commerce, Pricing & Operations
- **Live Inventory & Sold-Out Logic:** Automatically switches CTA between `ADD TO BAG` and `JOIN WAITLIST` based on Shopify `availableForSale`.
- **Real Multi-Currency & Regional Pricing:** Replace hardcoded exchange rates in `data.js` with **Shopify Markets** (`@inContext(country: AE)` in Storefront API) so shoppers pay in their real local currency (`AED`, `USD`, `GBP`, `EUR`, `SAR`, etc.).
- **Cart & Checkout:** Use Shopify Storefront Cart API (`cartCreate`, `cartLinesAdd`, `cartLinesUpdate`) and redirect to `checkoutUrl` (Shopify handles Apple Pay, Tabby/Tamara BNPL in UAE, Stripe/Shopify Payments, taxes, and fraud protection).
- **CRM & Waitlist:** Route `SHEBA_ARCHIVE.submitLead()` to a Vercel Function `/api/leads` that pushes emails + tags (`waitlist-dynasty-green`) straight into Klaviyo or HubSpot.
- **Instant Updates (Webhooks):** Configure Shopify webhooks (`products/update`, `collections/update`) to trigger cache revalidation so backend edits appear live within seconds.

---

## 5. Phased Future Plan (Roadmap)

### Phase 1 — Shopify Store Setup & Taxonomy (Week 1)
- Create Shopify store and configure **Shopify Markets** (UAE `AED` primary + GCC, US, UK, EU).
- Create Collections: `For Her`, `For Him`, `Unisex`, `Signature Collection`, `Discovery Sets`.
- Define **Product Metafields & Metaobjects** for chapters, olfactory acts, muses, totems, and videos.
- Upload the 4 existing fragrances with matching handles (`intrigue-pink`, `dynasty-green`, `intense-gold`, `enigma-peach`) and SKUs.

### Phase 2 — Vercel Backend API Layer (Week 2)
- Create a Custom App / Headless Channel in Shopify and save `SHOPIFY_STORE_DOMAIN` and `SHOPIFY_STOREFRONT_ACCESS_TOKEN` in **Vercel Environment Variables**.
- Build Vercel Functions in `/api/`:
  - `/api/catalog` — fetches collections & products (with category filtering: `?collection=for-her`).
  - `/api/product` — fetches single product + metafields + live stock by handle.
  - `/api/cart` — creates/updates Shopify cart and returns `checkoutUrl`.
  - `/api/leads` — connects Waitlist & Newsletter forms to Klaviyo/HubSpot.
- Update [vercel.json](file:///d:/Khant/sheba-project/vercel.json) CSP (`img-src`, `media-src`, `connect-src`) to allow `https://cdn.shopify.com`.

### Phase 3 — Frontend Upgrade: Categories, Filtering & Live Cart (Weeks 3–4)
- Add **Collection / Category pages** (`For Her`, `For Him`, `Unisex`, `All`) with live filters (Scent Family, Price, Availability).
- Replace static `dist/data.js` reads with live `/api/catalog` and `/api/product` data (keeping `data.js` as a graceful fallback during migration).
- Add slide-out **Shopping Bag Drawer** connected to Shopify Cart API + Checkout handoff.
- *(Optional but recommended for scale)*: Migrate the static `dist/` frontend to **Next.js (App Router) on Vercel** for server-side rendering (SSR), dynamic SEO metadata per product/category, ISR caching, and cleaner URLs (`/collections/for-her`, `/products/dynasty-green`).

### Phase 4 — Content Expansion & Personalization (Week 5+)
- Add new SKUs under **For Him**, **For Her**, and **Discovery Sets** directly in Shopify Admin.
- Connect the interactive **Scent Finder** to filter real Shopify products by olfactory metafields.
- Add **Customer Accounts** (Shopify Customer Account API) for order tracking and synced favourites (replacing `localStorage`).

### Phase 5 — Launch QA, Analytics & Optimization
- Test end-to-end checkout, UAE/GCC shipping rates, and mobile video framing (`1080×1080` cuts for all chapters).
- Add GA4 / Meta Pixel / TikTok Pixel (with CSP updated) and Vercel Speed Insights.
- Connect custom production domain (`maisonsheba.com` or similar) in Vercel & Shopify checkout domain (`checkout.maisonsheba.com`).
