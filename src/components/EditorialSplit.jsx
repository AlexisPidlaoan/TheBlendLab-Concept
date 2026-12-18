import { ArrowRight } from 'lucide-react';

const EDITORIAL_SPLITS = [
  {
    id: 'for-her',
    category: 'For Her',
    eyebrow: 'Feminine Extraits',
    title: 'For Her',
    subtitle: 'Florentine iris, velvet rose, and luminous white neroli.',
    image: '/images/editorial/for-her.svg',
    alt: 'Editorial flacon for the For Her fragrance collection',
  },
  {
    id: 'for-him',
    category: 'For Him',
    eyebrow: 'Masculine & Mineral',
    title: 'For Him',
    subtitle: 'Smoked agarwood, Haitian vetiver, and dry coastal stone.',
    image: '/images/editorial/for-him.svg',
    alt: 'Editorial flacon for the For Him fragrance collection',
  },
];

/**
 * Two-Column Editorial Split Section ("For Her" / "For Him")
 * Uses subtle hover zoom, zero heavy borders, and filters/scrolls into the
 * product catalog below when a column is selected.
 *
 * @param {object} props
 * @param {(category: string) => void} props.onSelectCategory
 */
export default function EditorialSplit({ onSelectCategory }) {
  function handleExploreCategory(category) {
    if (onSelectCategory) {
      onSelectCategory(category);
    }
    const collectionEl = document.getElementById('collection');
    if (collectionEl) {
      collectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-6xl px-6 py-8 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {EDITORIAL_SPLITS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleExploreCategory(item.category)}
              className="group block w-full bg-surface text-left transition-colors duration-300 hover:bg-surface-hover cursor-pointer"
            >
              {/* Image Container with Subtle Hover Zoom */}
              <div className="aspect-[16/11] w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-contain p-6 transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Minimal Editorial Caption */}
              <div className="flex items-end justify-between gap-4 px-8 pb-8 pt-2">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                    {item.eyebrow}
                  </p>
                  <h2 className="mt-1.5 font-serif text-3xl font-normal tracking-tight text-ink">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-neutral-600">
                    {item.subtitle}
                  </p>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-ink transition-transform duration-300 group-hover:translate-x-1">
                  <span>Explore</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
