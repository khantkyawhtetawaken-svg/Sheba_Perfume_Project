# Maison Sheba — Luxury Redesign Checklist, Recommendations & Next Steps

---

## 1. New Brand Color Names

| Hex | Where Used | Recommended Luxury Name | CSS Token |
|---|---|---|---|
| `#371833` | Announcement Bar background | **Imperial Plum** *(alt: Royal Aubergine)* | `--imperial-plum` |
| `#261123` | Main Navigation Bar background | **Midnight Velvet** *(alt: Nocturne Plum)* | `--midnight-velvet` |

> Both tones pair naturally with your existing antique gold (`#c7a76a`) and warm ivory (`#f6efe4`) — darker, richer, and more nocturnal than the previous burgundy.

---

## 2. Master Change List (Organized by Priority)

### Batch A — Clear Changes Ready to Code Now
1. **Announcement Bar:** Change background to `#371833` (**Imperial Plum**).
2. **Main Nav Bar:** Change background to `#261123` (**Midnight Velvet**) and **remove the tagline** under the `SHEBA` logo.
3. **Hero Section (`index.html`):** Keep clean poetic text only — remove any price mention and tighten the copy so the visual breathes.
4. **Enter Their World (`index.html`):** Remove the price from the 4 chapter cards.
5. **Follow Your Fascination (`index.html`):** Remove the price (pure curiosity/storytelling stage).
6. **Inside the Campaign (`index.html` Section 9):** Remove the campaign gallery/films section from the homepage.
7. **Product Detail Page (`product.html`) — World Explorer (Section 2/3):**
   - Place the **Story / Campaign Video as Slide 1** of the carousel, followed by the environment rooms.
   - **Remove** the separate *Campaign Film Theater* section (`#film`) further down the page.
8. **Product Detail Page & Homepage — Muse Section:** Remove the **Character Sheet** image and toggle button (`VIEW CHARACTER SHEET` / `Character Sheet`).
9. **Product Detail Page — Below Suggested Products:** Remove the closing banner image/band under *Continue Exploring* (`#closing`).
10. **Product Names Everywhere:** Remove color suffixes (`Pink`, `Green`, `Gold`, `Peach`) from all visible copy, titles, navigation, and metadata → use **`Intrigue`**, **`Dynasty`**, **`Intense`**, **`Enigma`**.
11. **Luxury Copy Edit:** Trim verbose paragraphs across Hero, Chapters, and PDP into shorter, editorial 1–2 line statements so graphics lead the experience.

### Batch B — New Interactive Feature
12. **Scroll-End Signup Popup + Persistent Floating Badge:**
    - Trigger a refined luxury invitation modal once the visitor scrolls near the end of the page (only once per session).
    - When dismissed/closed, collapse into a subtle, minimal floating pill/badge pinned at the **bottom-left** (e.g., `✦ PRIVATE INVITATION`) so the user can reopen it anytime without blocking content.

### Batch C — Waiting on Your Replacement Assets
13. **Image Updates:** Swap selected visuals for **Enigma** and **Dynasty** once you drop the new files into `dist/assets/products/`.

---

## 3. Do vs. Don't Suggestions (With Reasons)

### A. "Four Flacons to Remember" Shelf Section (`index.html`)
- **Recommendation: REMOVE IT.**
- **Why:** Visitors already see all 4 bottles in the **Hero** banner, then again in **Enter Their World** (4 cards), and again in **Follow Your Fascination** (4 tabs). Repeating a 4th shelf banner adds scroll fatigue and dilutes luxury pacing. Removing it creates a much tighter, museum-like rhythm.

### B. "A Matter of Instinct" Section (`index.html` — Perfumer's Table)
- **Recommendation: REIMAGINE WITH AN ARABIAN LUXURY RITUAL THEME.**
- **Why:** Right now it feels generic and text-heavy. Maison Sheba's DNA is royal Arabian palace heritage, bakhoor, spice, gardens, and mystery.
- **3 New Concept Directions (Pick One):**
  1. **"The Perfumer's Majlis" (Recommended):** Frame the finder as a private royal sitting room. Instead of clinical dropdowns, let the user choose by **Atmospheric Mood** (e.g., *Candlelit Bakhoor*, *Moonlit Courtyard*, *Gilded Spice*, *Desert Gold*) with 1 poetic line + dramatic visual reveal of their matching flacon.
  2. **"The Four Chambers" (Palace Architecture):** Each mood corresponds to a room in the palace (*The Library*, *The Emerald Courtyard*, *The Golden Hall*, *The Velvet Salon*). Clicking a chamber unveils its scent.
  3. **"The Scent Ritual" (Time of Day):** *Dusk* · *Midnight* · *Golden Hour* · *First Light* — ultra-minimal, visual-first, minimal words.

### C. Subscribe / Newsletter Section Near the Footer
- **Recommendation: REMOVE the large standalone subscribe block above the footer.**
- **Why:** If you add the **scroll-end signup popup + persistent bottom-left badge**, having a second big subscribe box right next to it at the bottom of the page feels repetitive and pushy (which hurts luxury brand perception).
- **What to do instead:** Keep **only one tiny, understated email input** tucked quietly inside the footer columns (for visitors who actively look in the footer), while the bottom-left badge handles the invitation gracefully.

### D. Removing Color Words from Product Names (`Intrigue`, `Dynasty`, `Intense`, `Enigma`)
- **Recommendation: DO IT (Big Luxury Upgrade).**
- **Why:** Adding color names (`Pink`, `Green`, `Peach`) sounds mass-market or cosmetic. Single-word evocative titles — **Intrigue**, **Dynasty**, **Intense**, **Enigma** — match haute parfumerie houses (*Amouage*, *Byredo*, *Maison Francis Kurkdjian*, *Initio*).
- **Technical safeguard (Don't break links):** Update all *display names* to single words, while keeping internal URLs/SKUs backwards-compatible via aliases (`?fragrance=enigma` and `?fragrance=enigma-peach` both work).

### E. Typography / Font Upgrade Suggestions
Currently you use `Cormorant Garamond` (display serif) + `Plus Jakarta Sans` (modern tech sans). `Plus Jakarta Sans` is slightly too "SaaS/startup" for a luxury Arabian perfume house.

| Option | Display / Headings | Body / UI | Vibe |
|---|---|---|---|
| **1. Haute Parfumerie (Recommended)** | **Cinzel** (small-caps engraved stone feel) or **Bodoni Moda** (high-contrast Vogue/Dior serif) | **Jost** (geometric Futura-inspired luxury sans) or **Tenor Sans** | Sharp, architectural, Chanel / Dior / Amouage prestige |
| **2. Poetic Arabian Editorial** | **Cormorant Garamond** *(keep, lighter weights 300/400 + wider letter-spacing)* | **Montserrat** *(uppercase tracked labels)* + **EB Garamond** *(body)* | Romantic, timeless palace archive |
| **3. Ultra-Modern Niche** | **Playfair Display** or **Italiana** | **Outfit** or **Syne** (thin tracked uppercase) | Minimalist, gallery-like, Byredo / Le Labo |

> **Best quick win:** Pair **`Bodoni Moda`** (for main display titles & fragrance names) + **`Cinzel`** (for `SHEBA` wordmark & small-caps eyebrows) + **`Jost`** (for crisp, airy UI labels and short copy). All 3 are free on Google Fonts and load fast.

### F. Luxury Storytelling ("Less Writing, Best Graphics") — Do's & Don'ts
- **DO:** Limit every section description to **1–2 short sentences (max 15–22 words)**.
- **DO:** Let full-bleed photography, video, negative space, and gold hairlines carry the emotion.
- **DO:** Save technical details (100 ml, concentration, ingredients, shipping, FAQ) strictly for the **Product Detail Page** (where buying intent lives).
- **DON'T:** Put prices on atmospheric homepage storytelling sections (*Hero*, *Enter Their World*, *Follow Your Fascination*).
- **DON'T:** Stack two text-heavy sections back-to-back without a full-bleed visual pause.

---

## 4. What You Can Do Right Now

### Your Side (Quick Decisions + Assets)
1. **Confirm the 3 open choices:**
   - Remove *"Four Flacons to Remember"*? *(Recommended: Yes)*
   - Remove the large pre-footer Subscribe band (keeping only the scroll-end popup + bottom-left badge + subtle footer input)? *(Recommended: Yes)*
   - Pick your preferred **Font Pairing** (Option 1: *Bodoni Moda + Cinzel + Jost*, Option 2, or Option 3) and **Arabian Ritual theme** for *A Matter of Instinct* (Option 1: *The Perfumer's Majlis*, Option 2, or Option 3).
2. **Prepare replacement images** for **Enigma** and **Dynasty** (drop them into `dist/assets/products/` or share which exact slots you want replaced).

### My Side (Can Implement Immediately Once You Confirm)
- **Step 1 (Design & Cleanup Pass):** Apply `#371833` / `#261123` colors, remove header tagline, update fonts, remove prices from Hero/Worlds/Fascination, rename all 4 fragrances to single-word names (`Intrigue`, `Dynasty`, `Intense`, `Enigma`), remove Character Sheet / Campaign Film / Inside the Campaign / closing banner, and trim all copy to concise luxury lines.
- **Step 2 (PDP Video Carousel + Scroll-End Popup):** Move each fragrance's story video into Slide 1 of the PDP World carousel, and build the scroll-end signup popup with its minimized bottom-left floating badge.
- **Step 3 (Arabian Instinct Section + Image Swaps):** Redesign the *Matter of Instinct* section with your chosen Arabian concept and swap in the new Enigma & Dynasty visuals.
