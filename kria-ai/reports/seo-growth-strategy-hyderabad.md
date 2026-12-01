# KRIA Tech — SEO Growth Strategy & Implementation Blueprint

**Date:** 2026-12-01  
**Target Market:** Hyderabad + Telangana (with Pan-India B2B reach)  
**Flagship Product:** Magnetic Acrylic Photo Frames  
**Core Objective:** Turn `kriatech.in` into a consistent source of WhatsApp & B2B bulk enquiries—not just passive traffic.

---

## 1. Strategic Positioning

> **"Custom Magnetic Acrylic Photo Frames – Personalised Photo Gifts & Bulk Orders in Hyderabad."**

### Customer Intent & Conversion Mapping
| Customer Segment | Search Intent | Desired Conversion Action |
| :--- | :--- | :--- |
| **Individual / Event Buyers** | Personalised photo frame / gift | 1-Tap WhatsApp enquiry (Starter Kit / custom order) |
| **Gift Shops / Resellers** | Acrylic photo frames wholesale | Bulk quotation (50–1,000+ pcs tiers) |
| **Event Planners / Corporates** | Custom photo magnets bulk | Business enquiry / Demo Starter Kit (₹999) |

---

## 2. Keyword-to-Page Architecture (1 Primary Keyword Per Page)

Currently, `kriatech.in` only has **1 indexable URL** (`https://kriatech.in/`), with product views using `?product=` query parameters. To rank for distinct commercial and local intents without keyword cannibalization, the site should expand into **4 clean, dedicated URLs**:

| Target URL | Primary Keyword (H1 & Title) | Supporting Keywords | Target Buyer |
| :--- | :--- | :--- | :--- |
| `https://kriatech.in/` *(Main Product Page)* | **Magnetic Acrylic Photo Frames** | Acrylic photo magnets, personalised acrylic photo frames, 2mm cast acrylic frames | All buyers + Resellers |
| `https://kriatech.in/hyderabad` *(Hyderabad Landing Page)* | **Custom Photo Magnets Hyderabad** | Acrylic photo frames Hyderabad, fridge magnet manufacturer Hyderabad, same-day/48hr pickup | Local Hyderabad & Telangana buyers |
| `https://kriatech.in/wholesale` *(Bulk Orders Page)* | **Photo Magnets Wholesale** | Acrylic photo frames wholesale, bulk photo magnets Telangana, B2B factory rates (₹37–₹56/pc) | Gift shops, resellers, event planners |
| `https://kriatech.in/gifts-hyderabad` *(Gifts Category Page)* | **Custom Photo Gifts Hyderabad** | Wedding return gifts Hyderabad, corporate photo magnets, birthday & pooja acrylic favors | Wedding planners, families, corporates |

---

## 3. Technical Execution Plan for `kriatech.in`

Because `kriatech.in` is served by Express (`server.ts`) + React (`KriaTechPortfolioPage.tsx`), clean SEO routes require both client-side routing and server-side `<head>` / `<noscript>` injection so Googlebot sees unique metadata per URL:

1. **Client-Side Clean Path Routing (`KriaTechPortfolioPage.tsx`):**
   - Map `/`, `/hyderabad`, `/wholesale`, and `/gifts-hyderabad` cleanly via `window.location.pathname` + `history.pushState` (no page reload, instant navigation).
   - Each view highlights the matching hero copy, pricing/MOQ table, local Hyderabad proof, and pre-filled WhatsApp CTA.
2. **Dynamic Per-Route Meta & `<noscript>` Injection (`server.ts`):**
   - Intercept `/hyderabad`, `/wholesale`, and `/gifts-hyderabad` in `server.ts` to inject route-specific `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph tags, and `<noscript>` `<h1>` content into the served `index.html`.
3. **Update `sitemap.xml` (`server.ts` & `public/sitemap.xml`):**
   - Add all 4 canonical URLs to `sitemap.xml` so Google Search Console indexes each page independently.
4. **Local SEO Reinforcement:**
   - Add Hyderabad neighborhoods/hubs naturally on `/hyderabad` (Jubilee Hills, Banjara Hills, Madhapur, Secunderabad, Begum Bazar) and Telangana delivery coverage on `/wholesale`.
   - Ensure Google Business Profile (GBP) links to `https://kriatech.in/hyderabad` or `https://kriatech.in/` with matching NAP (Name, Address, Phone: `+91-9392576792`).
