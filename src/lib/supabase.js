import { createClient } from '@supabase/supabase-js';

/**
 * Centralized Supabase Client Configuration
 * ---------------------------------------------------------------------------
 * Reads client-side credentials from Vite environment variables (`VITE_*` or
 * `NEXT_PUBLIC_*` fallback for convenience with Supabase dashboard snippets).
 *
 * Services used:
 * - PostgreSQL (`perfumes`, `perfume_variants`, `private_list_inquiries`)
 * - Supabase Storage (`perfumes` public bucket)
 */
const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_URL;

const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/**
 * True when both Supabase URL and key are configured and are not
 * placeholder template strings.
 */
export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !String(supabaseUrl).includes('your-project-ref') &&
    !String(supabaseAnonKey).startsWith('your_')
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
