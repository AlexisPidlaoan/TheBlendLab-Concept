-- =============================================================================
-- The Blend Lab — Supabase Schema, Indexes, Storage Bucket & RLS Policies
-- =============================================================================
-- Run this script in the Supabase SQL Editor (or via Supabase CLI migrations).
-- =============================================================================

-- 1. Tables
-- -----------------------------------------------------------------------------
create table if not exists public.perfumes (
  id text primary key,
  slug text unique not null,
  name text not null,
  category text not null check (category in ('For Her', 'For Him', 'Unisex')),
  notes jsonb not null default '{"top": [], "middle": [], "base": []}'::jsonb,
  image_primary text not null,
  image_hover text,
  featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.perfume_variants (
  id uuid primary key default gen_random_uuid(),
  perfume_id text not null references public.perfumes(id) on delete cascade,
  volume_ml integer not null check (volume_ml > 0),
  price_php numeric(10, 2) not null check (price_php >= 0),
  stock_qty integer not null default 0 check (stock_qty >= 0),
  sku text unique not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Optional private client list signups from the footer form
create table if not exists public.private_list_inquiries (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  created_at timestamptz not null default now()
);

-- 2. Indexes
-- -----------------------------------------------------------------------------
create index if not exists idx_perfumes_category_active
  on public.perfumes (category, is_active);

create index if not exists idx_perfumes_featured
  on public.perfumes (featured)
  where is_active = true;

create index if not exists idx_perfume_variants_perfume_active
  on public.perfume_variants (perfume_id, is_active);

create index if not exists idx_perfume_variants_sku
  on public.perfume_variants (sku);

-- 3. Row-Level Security (RLS)
-- -----------------------------------------------------------------------------
alter table public.perfumes enable row level security;
alter table public.perfume_variants enable row level security;
alter table public.private_list_inquiries enable row level security;

-- Public read-only access to active perfumes (no client INSERT/UPDATE/DELETE)
drop policy if exists "Public can read active perfumes" on public.perfumes;
create policy "Public can read active perfumes"
  on public.perfumes
  for select
  to anon, authenticated
  using (is_active = true);

-- Public read-only access to active perfume variants (no client INSERT/UPDATE/DELETE)
drop policy if exists "Public can read active perfume variants" on public.perfume_variants;
create policy "Public can read active perfume variants"
  on public.perfume_variants
  for select
  to anon, authenticated
  using (is_active = true);

-- Public insert-only access for footer newsletter / private list signups
drop policy if exists "Public can submit private list inquiries" on public.private_list_inquiries;
create policy "Public can submit private list inquiries"
  on public.private_list_inquiries
  for insert
  to anon, authenticated
  with check (char_length(trim(email)) > 3);

-- 4. Storage Bucket ("perfumes") & Public Read Policy
-- -----------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('perfumes', 'perfumes', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read access for perfumes bucket" on storage.objects;
create policy "Public read access for perfumes bucket"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'perfumes');

-- 5. Sample Seed Data (mirrors src/data/perfumes.js)
-- -----------------------------------------------------------------------------
insert into public.perfumes (id, slug, name, category, notes, image_primary, image_hover, featured, is_active)
values
  ('velvet-amber-edp', 'velvet-amber-edp', 'Velvet Amber EDP', 'Unisex', '{"top":["Pink Pepper","Bitter Orange"],"middle":["Labdanum Resin","Smoked Rose"],"base":["Golden Amber","Benzoin","Sandalwood"]}'::jsonb, '/images/perfumes/velvet-amber-primary.svg', '/images/perfumes/velvet-amber-hover.svg', true, true),
  ('iris-cendre-extrait', 'iris-cendre-extrait', 'Iris Cendré Extrait', 'For Her', '{"top":["Bergamot Zest","Angelica Seed"],"middle":["Florentine Orris","Violet Leaf"],"base":["White Suede","Ambrette","Cedarwood"]}'::jsonb, '/images/perfumes/iris-cendre-primary.svg', '/images/perfumes/iris-cendre-hover.svg', true, true),
  ('santal-blanc-edp', 'santal-blanc-edp', 'Santal Blanc EDP', 'Unisex', '{"top":["Green Cardamom","Aldehydes"],"middle":["Mysore Sandalwood","Papyrus"],"base":["Skin Musk","Cashmere Wood"]}'::jsonb, '/images/perfumes/santal-blanc-primary.svg', '/images/perfumes/santal-blanc-hover.svg', true, true),
  ('oud-noir-absolu', 'oud-noir-absolu', 'Oud Noir Absolu', 'For Him', '{"top":["Black Saffron","Elemi"],"middle":["Aged Oud","Incense Smoke"],"base":["Dark Patchouli","Vetiver","Birch Tar"]}'::jsonb, '/images/perfumes/oud-noir-primary.svg', '/images/perfumes/oud-noir-hover.svg', false, true),
  ('figue-sauvage-edp', 'figue-sauvage-edp', 'Figue Sauvage EDP', 'Unisex', '{"top":["Crushed Fig Leaf","Galbanum"],"middle":["Wild Black Fig","Neroli"],"base":["Virginia Cedar","White Oakmoss"]}'::jsonb, '/images/perfumes/figue-sauvage-primary.svg', '/images/perfumes/figue-sauvage-hover.svg', false, true),
  ('rose-de-mai-extrait', 'rose-de-mai-extrait', 'Rose de Mai Extrait', 'For Her', '{"top":["Mandarin Peel","Lychee Mist"],"middle":["Centifolia Rose","Peony"],"base":["Guaiac Wood","Clean Musk"]}'::jsonb, '/images/perfumes/rose-de-mai-primary.svg', '/images/perfumes/rose-de-mai-hover.svg', true, true),
  ('vetiver-mineral-edp', 'vetiver-mineral-edp', 'Vétiver Minéral EDP', 'For Him', '{"top":["Sea Salt","Grapefruit Rind"],"middle":["Haitian Vetiver","Clary Sage"],"base":["Grey Ambergris","Cypress"]}'::jsonb, '/images/perfumes/vetiver-mineral-primary.svg', '/images/perfumes/vetiver-mineral-hover.svg', false, true),
  ('neroli-blanc-cologne', 'neroli-blanc-cologne', 'Néroli Blanc Intense', 'For Her', '{"top":["Petitgrain","Lemon Blossom"],"middle":["Tunisian Neroli","Orange Flower"],"base":["White Tea","Soft Musk"]}'::jsonb, '/images/perfumes/neroli-blanc-primary.svg', '/images/perfumes/neroli-blanc-hover.svg', false, true)
on conflict (id) do nothing;

insert into public.perfume_variants (perfume_id, volume_ml, price_php, stock_qty, sku, is_active)
values
  ('velvet-amber-edp', 50, 1450, 18, 'TBL-VA-50', true),
  ('iris-cendre-extrait', 50, 1680, 12, 'TBL-IC-50', true),
  ('santal-blanc-edp', 100, 1590, 15, 'TBL-SB-100', true),
  ('oud-noir-absolu', 50, 1850, 9, 'TBL-ON-50', true),
  ('figue-sauvage-edp', 75, 1320, 14, 'TBL-FS-75', true),
  ('rose-de-mai-extrait', 50, 1720, 10, 'TBL-RM-50', true),
  ('vetiver-mineral-edp', 100, 1490, 0, 'TBL-VM-100', true),
  ('neroli-blanc-cologne', 100, 1280, 20, 'TBL-NB-100', true)
on conflict (sku) do nothing;
