import { collection, getDocs, query } from 'firebase/firestore';
import { ref, getDownloadURL } from 'firebase/storage';
import { db, storage, isFirebaseConfigured } from '../firebase';
import { PERFUMES } from '../data/perfumes';

const PERFUMES_COLLECTION = 'perfumes';

/**
 * Resolves an image reference to a usable browser URL.
 * - Direct URLs (`http://`, `https://`) and `/public` paths (`/images/...`) pass through unchanged.
 * - Cloud Storage object paths (e.g. `perfumes/velvet-amber.webp`) are resolved via `getDownloadURL`.
 *
 * @param {string | undefined} imageRef
 * @param {string} fallbackUrl
 * @returns {Promise<string>}
 */
async function resolveImageUrl(imageRef, fallbackUrl) {
  if (!imageRef) return fallbackUrl;
  if (imageRef.startsWith('http://') || imageRef.startsWith('https://') || imageRef.startsWith('/')) {
    return imageRef;
  }

  if (!isFirebaseConfigured || !storage) {
    return fallbackUrl;
  }

  try {
    return await getDownloadURL(ref(storage, imageRef));
  } catch {
    return fallbackUrl;
  }
}

/**
 * Fetches the luxury perfume catalog from Cloud Firestore (`perfumes` collection).
 * Automatically falls back to `PERFUMES` mock data if Firebase environment
 * variables are not configured yet, if the collection is empty, or if a
 * network/permission error occurs—ensuring the storefront renders immediately.
 *
 * @returns {Promise<{ items: Array, source: 'firestore' | 'mock-fallback' }>}
 */
export async function fetchPerfumes() {
  if (!isFirebaseConfigured || !db) {
    return {
      items: PERFUMES,
      source: 'mock-fallback',
    };
  }

  try {
    const perfumesQuery = query(collection(db, PERFUMES_COLLECTION));
    const snapshot = await getDocs(perfumesQuery);

    if (snapshot.empty) {
      return {
        items: PERFUMES,
        source: 'mock-fallback',
      };
    }

    const items = await Promise.all(
      snapshot.docs.map(async (doc) => {
        const data = doc.data();
        const imagePrimary = await resolveImageUrl(
          data.imagePrimary,
          '/images/perfumes/velvet-amber-primary.svg'
        );
        const imageHover = await resolveImageUrl(
          data.imageHover,
          imagePrimary
        );

        return {
          id: doc.id,
          name: data.name || 'Untitled Edition',
          volume: data.volume || '50 ml',
          price: Number(data.price) || 0,
          category: data.category || 'Unisex',
          notes: data.notes || { top: [], middle: [], base: [] },
          imagePrimary,
          imageHover,
          featured: Boolean(data.featured),
          inStock: data.inStock !== false,
        };
      })
    );

    return {
      items,
      source: 'firestore',
    };
  } catch (error) {
    console.warn('[perfumeService] Using mock fallback catalog:', error.message);
    return {
      items: PERFUMES,
      source: 'mock-fallback',
    };
  }
}
