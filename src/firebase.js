import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAnalytics, isSupported as isAnalyticsSupported } from 'firebase/analytics';

/**
 * Centralized Firebase Configuration Module
 * ---------------------------------------------------------------------------
 * Reads client-side credentials from Vite environment variables (`VITE_*`).
 * See `.env.example` for the full list of required keys.
 *
 * Services wired here:
 * - Firestore (`db`): Perfume catalog, notes metadata, and newsletter inquiries.
 * - Cloud Storage (`storage`): High-resolution bottle & editorial photography.
 * - Firebase Hosting: Configured in root `firebase.json` (serves `/dist` build).
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

/**
 * Checks that essential Firebase environment variables have been supplied
 * and are not placeholder template strings from `.env.example`.
 */
export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.storageBucket &&
    !String(firebaseConfig.apiKey).startsWith('your_') &&
    !String(firebaseConfig.projectId).startsWith('your-')
);

/**
 * Hosting metadata derived from the active Firebase project configuration.
 * Useful for canonical URLs and deployment diagnostics.
 */
export const hostingConfig = {
  publicDir: 'dist',
  defaultHostUrl: firebaseConfig.projectId
    ? `https://${firebaseConfig.projectId}.web.app`
    : null,
};

let app = null;
let db = null;
let storage = null;

if (isFirebaseConfigured) {
  // Reuse existing Firebase app instance across Vite Hot Module Replacement (HMR)
  app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  db = getFirestore(app);
  storage = getStorage(app);
}

/**
 * Lazily initializes Firebase Analytics only when supported by the browser
 * and when a measurementId is configured.
 *
 * @returns {Promise<import('firebase/analytics').Analytics | null>}
 */
export async function getFirebaseAnalytics() {
  if (!app || !firebaseConfig.measurementId) return null;
  const supported = await isAnalyticsSupported();
  return supported ? getAnalytics(app) : null;
}

export { app, db, storage, firebaseConfig };
