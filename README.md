# The Blend Lab — Luxury Perfume Storefront MVP

A minimalist, editorial luxury perfume storefront built with **Vite**, **React 19**, **Tailwind CSS v4**, and **Firebase** (Cloud Firestore, Cloud Storage, and Firebase Hosting). Styled in a **Cool Architectural Mist & Obsidian** palette tailored to physical glass flacons, matte obsidian caps, soft ivory labels, and sheer silver-gray organza packaging.

---

## Features

- **Minimalist Editorial Layout**
  - Slim top announcement bar (`Free shipping on orders over ₱1,500`)
  - Sticky navigation bar with `Home`, `Collection`, `About` links, centered **THE BLEND LAB** wordmark, and live `Order Bag` item counter
  - Full-width editorial hero with smooth-scroll **Shop Collection** action
  - Interactive two-column editorial split (`For Her` / `For Him`) with hover zoom and click-to-filter catalog scrolling
- **3-Column Perfume Catalog & Filtering**
  - Category filters (`All`, `For Her`, `For Him`, `Unisex`)
  - Primary and hover bottle imagery cross-fade
  - Olfactory pyramid summary (`Top`, `Heart`, `Base` notes), `Featured` / `Sold Out` state, and `₱` pricing
- **Product Detail Modal**
  - Opens on card click with full bottle preview, stock badge, structured **Top / Middle / Base** fragrance notes, quantity selector, and **Add to Bag** button
  - Closes via `Escape` key, backdrop click, or close button
- **Slide-Over Order Bag Drawer**
  - Quantity steppers, live `₱` subtotal, and complimentary shipping threshold indicator (`₱1,500`)
  - **Copy Order Summary** button that formats selected items, quantities, subtotal, and shipping status into a clean message ready to paste into Messenger or Instagram DM
- **Firebase Integration with Instant Fallback**
  - Centralized `src/firebase.js` configuration using Vite `VITE_*` environment variables
  - `fetchPerfumes()` in `src/services/perfumeService.js` queries Cloud Firestore (`perfumes`) and Cloud Storage, falling back automatically to `src/data/perfumes.js` when `.env` is not configured
  - Private Client List email signup in the footer wired to Firestore (`inquiries` collection)

---

## Tech Stack

- **Frontend:** React 19, Vite 7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Backend / Hosting:** Firebase JS SDK v11 (Firestore, Storage, Hosting, optional Analytics)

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
├── src/
│   ├── components/
│   │   ├── AnnouncementBar.jsx         # Top shipping threshold banner
│   │   ├── AtelierStory.jsx            # Brand craftsmanship pillars (#about)
│   │   ├── BagDrawer.jsx               # Slide-over Order Bag + Copy Order Summary
│   │   ├── CollectionSection.jsx       # Filterable 3-column perfume catalog
│   │   ├── EditorialSplit.jsx          # "For Her" / "For Him" split cards
│   │   ├── Footer.jsx                  # Private client list signup (Firestore inquiries)
│   │   ├── FragranceCard.jsx           # Perfume card with hover swap & quick-add
│   │   ├── Hero.jsx                    # Full-width editorial hero
│   │   ├── Navbar.jsx                  # Sticky navigation & Order Bag trigger
│   │   └── ProductDetailModal.jsx      # Detailed fragrance notes & quantity modal
│   ├── data/
│   │   ├── perfumes.js                 # 8-item mock Firestore "perfumes" catalog
│   │   └── catalog.js                  # Initial draft catalog data
│   ├── services/
│   │   ├── perfumeService.js           # fetchPerfumes() with Firestore + mock fallback
│   │   └── fragranceService.js         # Inquiry submission & legacy catalog helper
│   ├── firebase.js                     # Centralized Firebase config (VITE_* env vars)
│   ├── index.css                       # Tailwind CSS v4 & typography/color tokens
│   ├── App.jsx                         # Root storefront state & layout
│   └── main.jsx                        # React entry point
├── .env.example                        # Firebase environment variable template
├── .firebaserc                         # Firebase project alias
├── .gitignore
├── firebase.json                       # Hosting (/dist), Firestore, and Storage config
├── firestore.indexes.json
├── firestore.rules                     # Public read for perfumes; create-only inquiries
├── storage.rules                       # Public read for /perfumes/* & /fragrances/*
├── index.html                          # Google Fonts + root mount
├── package.json
└── vite.config.js
```

---

## Firestore Data Schema (`perfumes` Collection)

Each document in the Cloud Firestore `perfumes` collection (mirrored in `src/data/perfumes.js`) follows this structure:

```json
{
  "id": "velvet-amber-edp",
  "name": "Velvet Amber EDP",
  "volume": "50 ml",
  "price": 1450,
  "category": "Unisex",
  "notes": {
    "top": ["Pink Pepper", "Bitter Orange"],
    "middle": ["Labdanum Resin", "Smoked Rose"],
    "base": ["Golden Amber", "Benzoin", "Sandalwood"]
  },
  "imagePrimary": "/images/perfumes/velvet-amber-primary.svg",
  "imageHover": "/images/perfumes/velvet-amber-hover.svg",
  "featured": true,
  "inStock": true
}
```

> **Tip:** `imagePrimary` and `imageHover` also support Firebase Storage object paths (e.g., `perfumes/velvet-amber.webp`), which `perfumeService.js` resolves automatically via `getDownloadURL()`.

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Locally (Mock Fallback Mode)

No `.env` file is required to preview the UI—the app automatically loads `PERFUMES` from `src/data/perfumes.js`:

```bash
npm run dev
```

Open the local URL shown in your terminal (typically `http://localhost:5173`).

### 3. Connect Firebase (Optional / Production)

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Fill in your Firebase project credentials from **Firebase Console → Project Settings → General → Your apps**:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `VITE_FIREBASE_MEASUREMENT_ID` *(optional)*
3. Update `.firebaserc` with your Firebase project ID.

### 4. Build & Deploy to Firebase Hosting

```bash
npm run build
npm run preview   # Preview the production dist/ bundle locally
firebase deploy   # Deploy Hosting, Firestore rules, and Storage rules
```

---

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Locally serve the `dist/` production build |

---

## Pushing to GitHub

If this repository is not yet linked to a remote on GitHub:

```bash
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```
