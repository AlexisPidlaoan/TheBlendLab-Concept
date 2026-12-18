/**
 * Mock Perfume Catalog (Cloud Firestore "perfumes" Collection Mirror)
 * ---------------------------------------------------------------------------
 * Mirrors the exact document schema expected in the Firestore `perfumes`
 * collection. Used automatically by `perfumeService.js` when Firebase
 * environment variables are not yet configured or when the collection is empty.
 *
 * Schema per entry:
 * - id: string
 * - name: string
 * - volume: string
 * - price: number
 * - category: "For Her" | "For Him" | "Unisex"
 * - notes: { top: string[], middle: string[], base: string[] }
 * - imagePrimary: string
 * - imageHover: string
 * - featured: boolean
 * - inStock: boolean
 */
export const PERFUMES = [
  {
    id: 'velvet-amber-edp',
    name: 'Velvet Amber EDP',
    volume: '50 ml',
    price: 1450,
    category: 'Unisex',
    notes: {
      top: ['Pink Pepper', 'Bitter Orange'],
      middle: ['Labdanum Resin', 'Smoked Rose'],
      base: ['Golden Amber', 'Benzoin', 'Sandalwood'],
    },
    imagePrimary: '/images/perfumes/velvet-amber-primary.svg',
    imageHover: '/images/perfumes/velvet-amber-hover.svg',
    featured: true,
    inStock: true,
  },
  {
    id: 'iris-cendre-extrait',
    name: 'Iris Cendré Extrait',
    volume: '50 ml',
    price: 1680,
    category: 'For Her',
    notes: {
      top: ['Bergamot Zest', 'Angelica Seed'],
      middle: ['Florentine Orris', 'Violet Leaf'],
      base: ['White Suede', 'Ambrette', 'Cedarwood'],
    },
    imagePrimary: '/images/perfumes/iris-cendre-primary.svg',
    imageHover: '/images/perfumes/iris-cendre-hover.svg',
    featured: true,
    inStock: true,
  },
  {
    id: 'santal-blanc-edp',
    name: 'Santal Blanc EDP',
    volume: '100 ml',
    price: 1590,
    category: 'Unisex',
    notes: {
      top: ['Green Cardamom', 'Aldehydes'],
      middle: ['Mysore Sandalwood', 'Papyrus'],
      base: ['Skin Musk', 'Cashmere Wood'],
    },
    imagePrimary: '/images/perfumes/santal-blanc-primary.svg',
    imageHover: '/images/perfumes/santal-blanc-hover.svg',
    featured: true,
    inStock: true,
  },
  {
    id: 'oud-noir-absolu',
    name: 'Oud Noir Absolu',
    volume: '50 ml',
    price: 1850,
    category: 'For Him',
    notes: {
      top: ['Black Saffron', 'Elemi'],
      middle: ['Aged Oud', 'Incense Smoke'],
      base: ['Dark Patchouli', 'Vetiver', 'Birch Tar'],
    },
    imagePrimary: '/images/perfumes/oud-noir-primary.svg',
    imageHover: '/images/perfumes/oud-noir-hover.svg',
    featured: false,
    inStock: true,
  },
  {
    id: 'figue-sauvage-edp',
    name: 'Figue Sauvage EDP',
    volume: '75 ml',
    price: 1320,
    category: 'Unisex',
    notes: {
      top: ['Crushed Fig Leaf', 'Galbanum'],
      middle: ['Wild Black Fig', 'Neroli'],
      base: ['Virginia Cedar', 'White Oakmoss'],
    },
    imagePrimary: '/images/perfumes/figue-sauvage-primary.svg',
    imageHover: '/images/perfumes/figue-sauvage-hover.svg',
    featured: false,
    inStock: true,
  },
  {
    id: 'rose-de-mai-extrait',
    name: 'Rose de Mai Extrait',
    volume: '50 ml',
    price: 1720,
    category: 'For Her',
    notes: {
      top: ['Mandarin Peel', 'Lychee Mist'],
      middle: ['Centifolia Rose', 'Peony'],
      base: ['Guaiac Wood', 'Clean Musk'],
    },
    imagePrimary: '/images/perfumes/rose-de-mai-primary.svg',
    imageHover: '/images/perfumes/rose-de-mai-hover.svg',
    featured: true,
    inStock: true,
  },
  {
    id: 'vetiver-mineral-edp',
    name: 'Vétiver Minéral EDP',
    volume: '100 ml',
    price: 1490,
    category: 'For Him',
    notes: {
      top: ['Sea Salt', 'Grapefruit Rind'],
      middle: ['Haitian Vetiver', 'Clary Sage'],
      base: ['Grey Ambergris', 'Cypress'],
    },
    imagePrimary: '/images/perfumes/vetiver-mineral-primary.svg',
    imageHover: '/images/perfumes/vetiver-mineral-hover.svg',
    featured: false,
    inStock: false,
  },
  {
    id: 'neroli-blanc-cologne',
    name: 'Néroli Blanc Intense',
    volume: '100 ml',
    price: 1280,
    category: 'For Her',
    notes: {
      top: ['Petitgrain', 'Lemon Blossom'],
      middle: ['Tunisian Neroli', 'Orange Flower'],
      base: ['White Tea', 'Soft Musk'],
    },
    imagePrimary: '/images/perfumes/neroli-blanc-primary.svg',
    imageHover: '/images/perfumes/neroli-blanc-hover.svg',
    featured: false,
    inStock: true,
  },
];

export const PERFUME_CATEGORIES = ['All', 'For Her', 'For Him', 'Unisex'];
