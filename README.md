# The Blend Lab — Luxury Perfume Storefront MVP

A minimalist, editorial luxury perfume storefront built with **Vite**, **React 19**, **Tailwind CSS v4**, and **Supabase** (PostgreSQL, Row-Level Security, and Storage). Styled in a **Cool Architectural Mist & Obsidian** palette tailored to physical glass flacons, matte obsidian caps, soft ivory labels, and sheer silver-gray organza packaging.

---

## Features

- **Minimalist Editorial Layout**
  - Slim top announcement bar (`Free shipping on orders over ₱1,500`)
  - Sticky navigation bar with `Home`, `Collection`, `About` links, centered **THE BLEND LAB** wordmark, and live `Order Bag` item counter
  - Full-width editorial hero with smooth-scroll **Shop Collection** action
  - Interactive two-column editorial split (`For Her` / `For Him`) with hover zoom and click-to-filter catalog scrolling
- **3-Column Perfume Catalog, Filtering & Sorting**
  - Category filters (`All`, `For Her`, `For Him`, `Unisex`)
  - Sort options (`Featured`, `Price: Low to High`, `Price: High to Low`, `Name: A–Z`)
  - Primary and hover bottle imagery cross-fade
  - Olfactory pyramid summary (`Top`, `Heart`, `Base` notes), `Featured` / `Sold Out` state, and `₱` pricing
- **Product Detail Modal**
  - Opens on card click with full bottle preview, stock badge, structured **Top / Middle / Base** fragrance notes, quantity selector, and **Add to Bag** button
  - Closes via `Escape` key, backdrop click, or close button
- **Slide-Over Order Bag Drawer**
  - Quantity steppers, live `₱` subtotal, and complimentary shipping threshold indicator (`₱1,500`)
  - **Copy Order Summary** button that formats selected items, quantities, subtotal, and shipping status into a clean message ready to paste into Messenger or Instagram DM
- **Supabase Integration with Local Fallback**
  - Centralized `src/lib/supabase.js` client using `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
  - `fetchPerfumes()` in `src/services/perfumeService.js` queries `perfumes` + `perfume_variants` and resolves public URLs from the Supabase Storage `perfumes` bucket
  - Falls back to `src/data/perfumes.js` when environment variables are absent during local preview
  - Footer private client list signup persisted to `private_list_inquiries`

---

## Tech Stack

- **Frontend:** React 19, Vite 7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Backend & Storage:** Supabase (`@supabase/supabase-js`)

---

## Design System (Cool Architectural Mist & Obsidian)

| Token | Value | Usage |
| :--- | :--- | :--- |
| Canvas Background | `#FFFFFF` (`--color-canvas`) | Primary page background |
| Soft Ivory | `#F7F6F2` (`--color-ivory`) | Subtle section dividers and bottle-label accents |
| Cool Silver-Mist | `#E6E9EC` (`--color-surface`) | Product cards, hero image container, editorial panels |
| Surface Hover | `#DCE0E5` (`--color-surface-hover`) | Subtle cool mist card hover state |
| Matte Obsidian | `#1A1A1A` (`--color-ink`) | Serif headings, navigation links, primary CTA buttons |
| Cool Slate Gray | `#7D858D` (`--color-muted`) | Eyebrow tags, secondary labels, subtle metadata |
| Light Border | `#D5DAE0` (`--color-hairline`) | Section dividers and form outlines |
| Editorial Serif | `Cormorant Garamond` | Display headlines and product titles |
| Clean Sans-Serif | `Inter` | Body copy, navigation, UI controls |

---

## Project Structure

```text
├── public/                             # Static assets served from "/"
│   ├── favicon.svg
│   ├── README.md
│   └── images/
│       ├── editorial/                  # Editorial split visuals (for-her.svg, for-him.svg)
│       ├── fragrances/                 # Additional bottle SVG placeholders
│       ├── hero/                       # Hero flacon SVG (atelier-bottle.svg)
│       └── perfumes/                   # Primary & hover SVGs for all 8 perfume SKUs
├── supabase/
│   └── migrations/
│       └── 001_init_perfumes.sql       # Tables, indexes, RLS policies, bucket, seed data
├── src/
│   ├── components/
│   │   ├── AnnouncementBar.jsx         # Top shipping threshold banner
│   │   ├── AtelierStory.jsx            # Brand craftsmanship pillars (#about)
│   │   ├── BagDrawer.jsx               # Slide-over Order Bag + Copy Order Summary
│   │   ├── CollectionSection.jsx       # Filterable & sortable 3-column perfume catalog
│   │   ├── EditorialSplit.jsx          # "For Her" / "For Him" split cards
│   │   ├── Footer.jsx                  # Private client list signup (Supabase inquiries)
│   │   ├── FragranceCard.jsx           # Perfume card with hover swap & quick-add
│   │   ├── Hero.jsx                    # Full-width editorial hero
│   │   ├── Navbar.jsx                  # Sticky navigation & Order Bag trigger
│   │   └── ProductDetailModal.jsx      # Detailed fragrance notes & quantity modal
│   ├── data/
│   │   └── perfumes.js                 # 8-item local fallback catalog
│   ├── lib/
│   │   └── supabase.js                 # Centralized Supabase client (VITE_* env vars)
│   ├── services/
│   │   └── perfumeService.js           # fetchPerfumes() & submitPrivateListInquiry()
│   ├── index.css                       # Tailwind CSS v4 & typography/color tokens
│   ├── App.jsx                         # Root storefront state & layout
│   └── main.jsx                        # React entry point
├── .env.example                        # Supabase environment variable template
├── index.html                          # Google Fonts + root mount
├── package.json
└── vite.config.js
```

---

## Supabase Database & Storage Setup

1. Open your project's **SQL Editor** in the Supabase Dashboard.
2. Run [`supabase/migrations/001_init_perfumes.sql`](supabase/migrations/001_init_perfumes.sql). This creates:
   - `public.perfumes` and `public.perfume_variants` (`volume_ml`, `price_php`, `stock_qty`, `sku`)
   - `public.private_list_inquiries` for footer email signups
   - Indexes for category, featured, and variant SKU lookups
   - Row-Level Security (RLS) policies allowing public `SELECT` on active rows (`is_active = true`) with no client `INSERT`/`UPDATE`/`DELETE` on catalog tables
   - Public `"perfumes"` Storage bucket with read-only policy
   - Sample seed rows matching `src/data/perfumes.js`
3. Upload bottle photos to the `"perfumes"` Storage bucket and set `image_primary` / `image_hover` to either the relative object path (e.g. `velvet-amber/primary.webp`) or a full URL.

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Locally (Fallback Preview Mode)

Without a `.env` file, the storefront renders immediately using `src/data/perfumes.js`:

```bash
npm run dev
```

### 3. Connect Supabase

Copy `.env.example` to `.env` and fill in your credentials from **Supabase Dashboard → Project Settings → API**:

```bash
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 4. Production Build

```bash
npm run build
npm run preview
```
