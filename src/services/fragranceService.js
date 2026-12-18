import { collection, getDocs, addDoc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import { ref, getDownloadURL } from 'firebase/storage';
import { db, storage, isFirebaseConfigured } from '../firebase';
import { MOCK_FRAGRANCES } from '../data/catalog';

const FRAGRANCES_COLLECTION = 'fragrances';
const INQUIRIES_COLLECTION = 'inquiries';

/**
 * Resolves a fragrance image URL from Firebase Storage if `storagePath` is
 * available and Firebase is configured; otherwise returns the local `/public`
 * fallback path.
 *
 * @param {string | undefined} storagePath - Object path in Firebase Storage (e.g. "fragrances/iris.webp")
 * @param {string} fallbackPath - Local path under `/public`
 * @returns {Promise<string>}
 */
export async function resolveFragranceImageUrl(storagePath, fallbackPath) {
  if (!isFirebaseConfigured || !storage || !storagePath) {
    return fallbackPath;
  }

  try {
    const fileRef = ref(storage, storagePath);
    return await getDownloadURL(fileRef);
  } catch {
    // Gracefully fall back to local `/public` placeholder if Storage object is not uploaded yet
    return fallbackPath;
  }
}

/**
 * Fetches the perfume catalog from Cloud Firestore and resolves Storage media URLs.
 * Falls back cleanly to `MOCK_FRAGRANCES` if Firebase env vars are missing or
 * the Firestore collection is still empty.
 *
 * @returns {Promise<{ items: Array, source: 'firestore' | 'local-seed' }>}
 */
export async function fetchFragrances() {
  if (!isFirebaseConfigured || !db) {
    return { items: MOCK_FRAGRANCES, source: 'local-seed' };
  }

  try {
    const catalogQuery = query(
      collection(db, FRAGRANCES_COLLECTION),
      orderBy('edition', 'asc')
    );
    const snapshot = await getDocs(catalogQuery);

    if (snapshot.empty) {
      return { items: MOCK_FRAGRANCES, source: 'local-seed' };
    }

    const items = await Promise.all(
      snapshot.docs.map(async (doc) => {
        const data = doc.data();
        const fallbackImage = data.imagePath || '/images/fragrances/bottle-01.svg';
        const resolvedImage = await resolveFragranceImageUrl(
          data.storagePath,
          fallbackImage
        );

        return {
          id: doc.id,
          ...data,
          imagePath: resolvedImage,
        };
      })
    );

    return { items, source: 'firestore' };
  } catch (error) {
    console.warn('[fragranceService] Falling back to local catalog:', error.message);
    return { items: MOCK_FRAGRANCES, source: 'local-seed' };
  }
}

/**
 * Persists a private client / newsletter inquiry to Firestore.
 * In local-seed mode (no `.env`), returns a simulated success response so
 * UI flows remain testable offline.
 *
 * @param {string} email
 * @returns {Promise<{ ok: boolean, persisted: boolean }>}
 */
export async function submitPrivateListInquiry(email) {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail) {
    throw new Error('Please enter a valid email address.');
  }

  if (!isFirebaseConfigured || !db) {
    return { ok: true, persisted: false };
  }

  await addDoc(collection(db, INQUIRIES_COLLECTION), {
    email: normalizedEmail,
    createdAt: serverTimestamp(),
  });

  return { ok: true, persisted: true };
}
