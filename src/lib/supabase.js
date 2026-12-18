import { createClient } from '@supabase/supabase-js';

/**
 * Centralized Supabase Client Configuration
 * ---------------------------------------------------------------------------
 * Reads client-side credentials from Vite environment variables (`VITE_*`).
 * See `.env.example` for the required variables.
 *
 * Services used:
 * - PostgreSQL (`perfumes`, `perfume_variants`, `private_list_inquiries`)
 * - Supabase Storage (`perfumes` public bucket)
 */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/**
 * True when both Supabase URL and anon key are configured and are not
 * placeholder template values from `.env.example`.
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
