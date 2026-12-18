/**
 * Curated Luxury Perfume Catalog (Local MVP Seed / Fallback)
 * ---------------------------------------------------------------------------
 * Used automatically when `.env` Firebase credentials are not yet connected,
 * or as a blueprint for seeding your Firestore `fragrances` collection.
 */
export const MOCK_FRAGRANCES = [
  {
    id: 'iris-cendre',
    edition: 'N° 01',
    name: 'Iris Cendré',
    family: 'Floral Powdery',
    concentration: 'Extrait de Parfum',
    volumeMl: 50,
    price: 265,
    notes: ['Florentine Orris', 'Smoked Violet', 'White Suede'],
    description:
      'Cool Tuscan orris butter veiled in mineral ash and pale suede.',
    imagePath: '/images/fragrances/bottle-01.svg',
    storagePath: 'fragrances/iris-cendre.webp',
    featured: true,
  },
  {
    id: 'santal-blanc',
    edition: 'N° 02',
    name: 'Santal Blanc',
    family: 'Woody',
    concentration: 'Eau de Parfum',
    volumeMl: 50,
    price: 240,
    notes: ['Mysore Sandalwood', 'Cardamom Pod', 'Skin Musk'],
    description:
      'Warm pale woods softened by crushed green cardamom and linen.',
    imagePath: '/images/fragrances/bottle-02.svg',
    storagePath: 'fragrances/santal-blanc.webp',
    featured: true,
  },
  {
    id: 'figue-noire',
    edition: 'N° 03',
    name: 'Figue Noire',
    family: 'Botanical',
    concentration: 'Eau de Parfum',
    volumeMl: 50,
    price: 230,
    notes: ['Black Fig Leaf', 'Galbanum', 'Virginia Cedar'],
    description:
      'Sun-warmed fig bark and crisp green sap grounded in dry cedar.',
    imagePath: '/images/fragrances/bottle-03.svg',
    storagePath: 'fragrances/figue-noire.webp',
    featured: false,
  },
  {
    id: 'ambre-mineral',
    edition: 'N° 04',
    name: 'Ambre Minéral',
    family: 'Amber',
    concentration: 'Extrait de Parfum',
    volumeMl: 50,
    price: 285,
    notes: ['Grey Ambergris', 'Labdanum Resin', 'Sea Salt'],
    description:
      'Salted coastal stone balanced with resinous cistus and dry amber.',
    imagePath: '/images/fragrances/bottle-04.svg',
    storagePath: 'fragrances/ambre-mineral.webp',
    featured: true,
  },
];

export const SCENT_FAMILIES = ['All', 'Floral Powdery', 'Woody', 'Botanical', 'Amber'];
