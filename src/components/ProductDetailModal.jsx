import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';

/**
 * ProductDetailModal
 * Lightweight modal displaying full perfume details, stock badge, structured
 * Top/Middle/Base fragrance notes, quantity selector, and Add to Bag action.
 * Closes on Escape key, close button click, or backdrop click.
 *
 * @param {object} props
 * @param {object | null} props.perfume
 * @param {() => void} props.onClose
 * @param {(perfume: object, quantity: number) => void} props.onAddToBag
 */
export default function ProductDetailModal({ perfume, onClose, onAddToBag }) {
  const [quantity, setQuantity] = useState(1);

  // Reset quantity whenever a new perfume is opened
  useEffect(() => {
    if (perfume) {
      setQuantity(1);
    }
  }, [perfume]);

  // Close on Escape key
  useEffect(() => {
    if (!perfume) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [perfume, onClose]);

  if (!perfume) return null;

  const {
    name,
    volume,
    price,
    category,
    notes = { top: [], middle: [], base: [] },
    imagePrimary,
    inStock,
  } = perfume;

  function handleAdd() {
    if (!inStock) return;
    onAddToBag(perfume, quantity);
    onClose();
  }

  return (
    <div
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`${name} details`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-[1px] sm:p-6"
    >
      <div className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden bg-white shadow-2xl md:grid-cols-12">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 p-1.5 text-muted transition-colors hover:text-ink cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left: Product Image (#E6E9EC Cool Silver-Mist Surface) */}
        <div className="flex items-center justify-center bg-surface p-8 md:col-span-5">
          <img
            src={imagePrimary}
            alt={name}
            className="aspect-[4/5] w-full max-w-[260px] object-contain"
          />
        </div>

        {/* Right: Structured Details & Actions */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
          <div>
            {/* Category & Stock Badge */}
            <div className="flex items-center gap-3 pr-8">
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                {category}
              </span>
              <span className="text-neutral-300">&bull;</span>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] ${
                  inStock
                    ? 'bg-surface text-ink'
                    : 'bg-neutral-200 text-neutral-500'
                }`}
              >
                {inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            {/* Title, Volume & Price */}
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ink">
              {name}
            </h2>
            <div className="mt-2 flex items-baseline gap-4">
              <span className="text-lg font-normal text-ink">
                ₱{Number(price).toLocaleString()}
              </span>
              <span className="text-xs uppercase tracking-[0.16em] text-muted">
                {volume}
              </span>
            </div>

            {/* Fragrance Notes Breakdown */}
            <div className="mt-6 border-t border-hairline pt-5">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                Fragrance Notes
              </p>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink">
                    Top Notes
                  </dt>
                  <dd className="mt-0.5 text-neutral-600">
                    {notes.top?.length ? notes.top.join(' · ') : '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink">
                    Middle Notes
                  </dt>
                  <dd className="mt-0.5 text-neutral-600">
                    {notes.middle?.length ? notes.middle.join(' · ') : '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink">
                    Base Notes
                  </dt>
                  <dd className="mt-0.5 text-neutral-600">
                    {notes.base?.length ? notes.base.join(' · ') : '—'}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Quantity Selector + Add to Bag */}
          <div className="mt-8 flex flex-col gap-3 border-t border-hairline pt-6 sm:flex-row sm:items-center">
            <div className="inline-flex items-center justify-between border border-hairline bg-white sm:justify-start">
              <button
                type="button"
                disabled={!inStock || quantity <= 1}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-3 text-muted transition-colors hover:text-ink disabled:opacity-40 cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-10 text-center text-xs font-medium text-ink">
                {quantity}
              </span>
              <button
                type="button"
                disabled={!inStock}
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="p-3 text-muted transition-colors hover:text-ink disabled:opacity-40 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              disabled={!inStock}
              onClick={handleAdd}
              className="flex-1 bg-ink px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-300 cursor-pointer"
            >
              {inStock ? 'Add to Bag' : 'Out of Stock'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
