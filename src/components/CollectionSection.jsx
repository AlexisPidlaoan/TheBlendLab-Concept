import { useEffect, useMemo, useState } from 'react';
import { fetchPerfumes } from '../services/perfumeService';
import { PERFUME_CATEGORIES } from '../data/perfumes';
import FragranceCard from './FragranceCard';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A–Z' },
];

/**
 * CollectionSection
 * Fetches perfumes via `perfumeService.fetchPerfumes()` (Supabase when configured,
 * mock catalog fallback otherwise) with category filtering and sorting.
 *
 * @param {object} props
 * @param {(perfume: object, quantity?: number) => void} props.onAddToBag
 * @param {(perfume: object) => void} props.onSelectPerfume
 * @param {string} [props.selectedCategory='All']
 * @param {(category: string) => void} [props.onSelectCategory]
 */
export default function CollectionSection({
  onAddToBag,
  onSelectPerfume,
  selectedCategory: controlledCategory,
  onSelectCategory,
}) {
  const [perfumes, setPerfumes] = useState([]);
  const [dataSource, setDataSource] = useState('mock-fallback');
  const [internalCategory, setInternalCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [isLoading, setIsLoading] = useState(true);

  const selectedCategory = controlledCategory ?? internalCategory;
  const setSelectedCategory = onSelectCategory ?? setInternalCategory;

  useEffect(() => {
    let isMounted = true;

    async function loadCatalog() {
      setIsLoading(true);
      const { items, source } = await fetchPerfumes();
      if (isMounted) {
        setPerfumes(items);
        setDataSource(source);
        setIsLoading(false);
      }
    }

    loadCatalog();
    return () => {
      isMounted = false;
    };
  }, []);

  const visiblePerfumes = useMemo(() => {
    const filtered =
      selectedCategory === 'All'
        ? [...perfumes]
        : perfumes.filter((item) => item.category === selectedCategory);

    switch (sortBy) {
      case 'price-asc':
        return filtered.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return filtered.sort((a, b) => b.price - a.price);
      case 'name-asc':
        return filtered.sort((a, b) => a.name.localeCompare(b.name));
      case 'featured':
      default:
        return filtered.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
  }, [perfumes, selectedCategory, sortBy]);

  return (
    <section id="collection" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
      {/* Section Heading & Data Source Indicator */}
      <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.22em] text-muted">
            The Permanent Collection
          </p>
          <h2 className="font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
            Signature Extraits &amp; Eaux
          </h2>
        </div>

        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-muted">
          <span
            className={`h-2 w-2 rounded-full ${
              dataSource === 'supabase' ? 'bg-emerald-600' : 'bg-neutral-400'
            }`}
          />
          <span>
            {dataSource === 'supabase'
              ? 'Supabase Live Catalog'
              : 'Local Preview Catalog'}
          </span>
        </div>
      </div>

      {/* Category Filter Bar + Sort Selector */}
      <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {PERFUME_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  active
                    ? 'bg-ink text-white'
                    : 'bg-surface text-muted hover:bg-surface-hover hover:text-ink'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="catalog-sort"
            className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted"
          >
            Sort
          </label>
          <select
            id="catalog-sort"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="border border-hairline bg-white px-3 py-2 text-xs font-medium uppercase tracking-[0.12em] text-ink focus:border-ink focus:outline-none cursor-pointer"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 3-Column Product Grid */}
      {isLoading ? (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-[460px] animate-pulse bg-surface p-6"
              aria-hidden="true"
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePerfumes.map((perfume) => (
            <FragranceCard
              key={perfume.id}
              fragrance={perfume}
              onAddToBag={onAddToBag}
              onSelect={onSelectPerfume}
            />
          ))}
        </div>
      )}
    </section>
  );
}
