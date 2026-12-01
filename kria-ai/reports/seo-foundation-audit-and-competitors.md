# KRIA Tech — SEO Foundation Audit, Competitor & Keyword Report

**Date:** 2026-12-01  
**Domain:** `https://kriatech.in`  
**Hosting:** Vercel (Static Vite SPA + Edge CDN, `vercel.json`)

---

## 1. Existing Website Audit (`kriatech.in`)

| Area | Status | Details |
| :--- | :---: | :--- |
| **Vercel Routing & Static Files** | ✅ Pass | `vercel.json` builds `dist/` via `npm run build` and serves `public/sitemap.xml`, `public/robots.txt`, `google81c247d102102a90.html`, and `public/images/*.webp` directly from `dist/`. |
| **Title & Meta Tags** | ✅ Updated | Title targets `Magnetic Acrylic Photo Frames in Hyderabad \| KRIA Tech Wholesale`; description targets Hyderabad, Telangana, events, and bulk orders. |
| **Schema.org Structured Data** | ✅ Updated | `LocalBusiness`, `Organization`, `WebSite`, `BreadcrumbList`, `Product` (Starter Kit + Wholesale Catalog), `AggregateOffer` (₹27–₹113), and `FAQPage` in `index.html`. |
| **Google Search Console** | ✅ Ready | Verification file `/google81c247d102102a90.html` + `<meta name="google-site-verification">` present. Submit `https://kriatech.in/sitemap.xml` in GSC. |
| **GA4 & WhatsApp Tracking** | ✅ Wired | `src/main.tsx` loads GA4 when `VITE_GA_MEASUREMENT_ID` is set in Vercel Environment Variables and tracks all `wa.me` clicks as `whatsapp_click`. |
| **Image SEO & Performance** | ✅ Upgraded | Product thumbnails converted to SEO-named `.webp` files (up to 93% smaller) with `loading="lazy"` and keyword `alt` text. |

---

## 2. Competitor & Market Benchmark (India / Hyderabad)

### Local & B2B Competitors
1. **Hyderabad Local Fabricators (IndiaMART / Tradeindia / Justdial):**
   - Hubs in Secunderabad, KPHB Colony, and Begum Bazar quote **₹30–₹60/pc** for basic printed fridge magnets, often using cheaper flexible rubber magnets or vinyl sticker pasting.
   - **KRIA Tech Advantage:** 100% cell-cast 2mm dual-plate acrylic (4mm sandwich), UV photographic printing, and **8× Grade N35 rare-earth neodymium magnets**—with transparent online bulk pricing (₹37–₹56/pc at 100 pcs) and a ₹999 24-piece Demo Starter Kit.
2. **Pan-India Print-on-Demand & Gifting Portals (Printo, DoozyPics, Art Street, AbhishekID, Amazon/Meesho):**
   - Retail single/pack pricing ranges from **₹80–₹250+/pc** (up to ₹500–₹1,100 for curated sets).
   - **KRIA Tech Advantage:** Factory-direct Hyderabad pricing at **50%+ lower cost** for resellers, stall owners, wedding planners, and corporate gifting agencies, plus 24–48 hour local turnaround.

---

## 3. Validated Keyword Matrix (Hyderabad + Telangana + B2B)

| Keyword | Search Intent | Priority | Current Target |
| :--- | :--- | :---: | :--- |
| `magnetic acrylic photo frames` | Product / Commercial | Very High | `index.html` Title, H1 (`<noscript>`), Product Schema |
| `acrylic photo magnets` | Product / Commercial | Very High | `index.html` Meta, Schema, Image Alt Text |
| `custom photo magnets Hyderabad` | Local + Custom | Very High | `index.html` Meta, `LocalBusiness` Schema |
| `personalised acrylic photo frames` | Individual / Gift | High | `index.html` Meta, Product Descriptions |
| `acrylic photo frames Hyderabad` | Local Sourcing | High | `index.html` Keywords, Image Filenames |
| `photo magnets wholesale` | B2B Reseller | High | `index.html` Keywords, `AggregateOffer` Schema |
| `acrylic photo frames wholesale` | B2B Reseller | High | `index.html` Title & OfferCatalog |
| `bulk photo magnets Telangana` | Regional B2B | Medium | `index.html` Meta Description & Keywords |
| `custom photo gifts Hyderabad` | Wedding / Event / Corporate | Medium | `index.html` Keywords & FAQ Schema |

---

## 4. Finalised Product Specifications Reference
Synced in `kria-ai/knowledge-base/products.md` and `kria-ai/knowledge-base/business-profile.md`:
- **Material:** 2mm cell-cast monolithic acrylic (front + back plate = 4mm sandwich), 93% optical clarity.
- **Magnets:** 8× Grade N35 rare-earth neodymium cores per frame.
- **MOQ & Bulk Tiers:** 50 pcs (15% off), 100 pcs (25% off, 20% GM anchor: ₹37–₹85/pc), 250 pcs (28% off), 500 pcs (30% off), 1,000+ pcs (33% off).
- **Demo Starter Kit:** 24 pieces (20 frames + 4 keychains) for ₹999 with free pan-India air delivery.
