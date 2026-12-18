import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { PERFUMES } from '../data/perfumes';

const STORAGE_BUCKET = 'perfumes';
const DEFAULT_FALLBACK_IMAGE = '/images/perfumes/velvet-amber-primary.svg';

/**
 * Resolves an image path or URL for a perfume entry.
 * - Full URLs (`http://`, `https://`) and `/public` paths (`/images/...`) pass through unchanged.
 * - Relative object paths (e.g. `velvet-amber/primary.webp`) resolve against the
 *   Supabase Storage `"perfumes"` public bucket via `getPublicUrl()`.
 *
 * @param {string | null | undefined} imageRef
 * @param {string} fallbackUrl
 * @returns {string}
 */
function resolveStorageImageUrl(imageRef, fallbackUrl) {
  if (!imageRef) return fallbackUrl;
  if (
    imageRef.startsWith('http://') ||
    imageRef.startsWith('https://') ||
    imageRef.startsWith('/')
  ) {
    return imageRef;
  }

  if (!supabase) {
    return fallbackUrl;
  }

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(imageRef);
  return data?.publicUrl || fallbackUrl;
}

/**
 * Maps a Supabase `perfumes` row (with joined `perfume_variants`) into the
 * flat storefront UI card shape.
 *
 * @param {object} row
 * @returns {object}
 */
function mapPerfumeRowToCard(row) {
  const activeVariants = (row.perfume_variants || [])
    .filter((variant) => variant.is_active !== false)
    .sort((a, b) => Number(a.volume_ml) - Number(b.volume_ml));

  const primaryVariant = activeVariants[0] || {
    volume_ml: 50,
    price_php: 0,
    stock_qty: 0,
  };

  const imagePrimary = resolveStorageImageUrl(
    row.image_primary,
    DEFAULT_FALLBACK_IMAGE
  );
  const imageHover = resolveStorageImageUrl(row.image_hover, imagePrimary);

  return {
    id: row.id,
    name: row.name || 'Untitled Edition',
    volume: `${primaryVariant.volume_ml} ml`,
    price: Number(primaryVariant.price_php) || 0,
    category: row.category || 'Unisex',
    notes: row.notes || { top: [], middle: [], base: [] },
    imagePrimary,
    imageHover,
    featured: Boolean(row.featured),
    inStock: activeVariants.some((variant) => Number(variant.stock_qty) > 0),
    variants: activeVariants,
  };
}

/**
 * Fetches active perfumes and their variants from Supabase.
 * Falls back to `PERFUMES` in `src/data/perfumes.js` when `VITE_SUPABASE_URL`
 * or `VITE_SUPABASE_ANON_KEY` are absent during local preview.
 *
 * @returns {Promise<{ items: Array, source: 'supabase' | 'mock-fallback' }>}
 */
export async function fetchPerfumes() {
  if (!isSupabaseConfigured || !supabase) {
    return {
      items: PERFUMES,
      source: 'mock-fallback',
    };
  }

  try {
    const { data, error } = await supabase
      .from('perfumes')
      .select(
        `
        id,
        name,
        category,
        notes,
        image_primary,
        image_hover,
        featured,
        is_active,
        perfume_variants (
          id,
          volume_ml,
          price_php,
          stock_qty,
          sku,
          is_active
        )
      `
      )
      .eq('is_active', true)
      .order('featured', { ascending: false })
      .order('name', { ascending: true });

    if (error) {
      throw error;
    }

    const items = (data || []).map(mapPerfumeRowToCard);

    return {
      items,
      source: 'supabase',
    };
  } catch (error) {
    console.warn('[perfumeService] Using mock fallback catalog:', error.message);
    return {
      items: PERFUMES,
      source: 'mock-fallback',
    };
  }
}

/**
 * Persists a private client list signup to Supabase (`private_list_inquiries`).
 * When env vars are absent during local preview, returns a non-persisted preview success.
 *
 * @param {string} email
 * @returns {Promise<{ ok: boolean, persisted: boolean }>}
 */
export async function submitPrivateListInquiry(email) {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail) {
    throw new Error('Please enter a valid email address.');
  }

  if (!isSupabaseConfigured || !supabase) {
    return { ok: true, persisted: false };
  }

  const { error } = await supabase
    .from('private_list_inquiries')
    .insert({ email: normalizedEmail });

  if (error) {
    throw new Error(error.message || 'Unable to save request.');
  }

  return { ok: true, persisted: true };
}
