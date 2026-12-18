import { Plus } from 'lucide-react';

/**
 * FragranceCard
 * Renders a single perfume document inside a Cool Silver-Mist (#E6E9EC) card surface
 * with primary/hover bottle imagery, olfactory pyramid notes, and stock state.
 * Clicking the card opens the Product Detail Modal; clicking Add to Bag adds 1 unit directly.
 *
 * @param {object} props
 * @param {object} props.fragrance
 * @param {(fragrance: object, quantity?: number) => void} props.onAddToBag
 * @param {(fragrance: object) => void} props.onSelect
 */
export default function FragranceCard({ fragrance, onAddToBag, onSelect }) {
  const {
    name,
    volume,
    price,
    category,
    notes = { top: [], middle: [], base: [] },
    imagePrimary,
    imageHover,
    featured,
    inStock,
  } = fragrance;

  const formattedPrice = `₱${Number(price).toLocaleString()}`;

  function handleCardKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect?.(fragrance);
    }
  }

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onSelect?.(fragrance)}
      onKeyDown={handleCardKeyDown}
      aria-label={`View details for ${name}`}
      className="group flex flex-col justify-between bg-surface p-6 text-left transition-colors duration-300 hover:bg-surface-hover cursor-pointer focus-visible:outline-2 focus-visible:outline-ink"
    >
      <div>
        {/* Card Header Metadata */}
        <div className="mb-4 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
          <span>{category}</span>
          <span>
            {!inStock ? 'Sold Out' : featured ? 'Featured' : volume}
          </span>
        </div>

        {/* Bottle Visual with Primary / Hover Cross-fade */}
        <div className="relative mb-6 aspect-[4/5] w-full overflow-hidden bg-white/60 p-4">
          <img
            src={imagePrimary}
            alt={name}
            loading="lazy"
            className="h-full w-full object-contain transition-opacity duration-500 group-hover:opacity-0"
          />
          <img
            src={imageHover || imagePrimary}
            alt={`${name} label detail`}
            loading="lazy"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-contain p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        </div>

        {/* Fragrance Title & Price */}
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-2xl font-normal tracking-tight text-ink">
            {name}
          </h3>
          <span className="shrink-0 text-sm font-normal text-ink">
            {formattedPrice}
          </span>
        </div>

        {/* Volume */}
        <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">
          {volume}
        </p>
      </div>

      {/* Olfactory Notes Pyramid + Quick Add Action */}
      <div className="mt-5 border-t border-hairline pt-4">
        <dl className="mb-5 space-y-1.5 text-xs text-muted">
          <div className="flex gap-1.5">
            <dt className="shrink-0 font-medium uppercase tracking-[0.1em] text-ink">
              Top:
            </dt>
            <dd className="truncate">{notes.top?.join(', ')}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="shrink-0 font-medium uppercase tracking-[0.1em] text-ink">
              Heart:
            </dt>
            <dd className="truncate">{notes.middle?.join(', ')}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="shrink-0 font-medium uppercase tracking-[0.1em] text-ink">
              Base:
            </dt>
            <dd className="truncate">{notes.base?.join(', ')}</dd>
          </div>
        </dl>

        <button
          type="button"
          disabled={!inStock}
          onClick={(event) => {
            event.stopPropagation();
            onAddToBag(fragrance, 1);
          }}
          className="flex w-full items-center justify-center gap-2 border border-ink bg-transparent px-4 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:border-neutral-300 disabled:text-neutral-400 disabled:hover:bg-transparent cursor-pointer"
        >
          {inStock ? (
            <>
              <Plus className="h-3.5 w-3.5" />
              <span>Add to Bag</span>
            </>
          ) : (
            <span>Out of Stock</span>
          )}
        </button>
      </div>
    </article>
  );
}
