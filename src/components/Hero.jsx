import { ArrowDownRight } from 'lucide-react';

/**
 * Full-Width Editorial Hero Section
 * Features a clean editorial headline, a concise one-line hook, and a
 * "Shop Collection" button that smoothly scrolls to the catalog.
 */
export default function Hero() {
  function handleScrollToCollection(event) {
    event.preventDefault();
    const target = document.getElementById('collection');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <section id="home" className="w-full bg-white">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-12 lg:px-8 lg:pt-24 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Headline & Hook */}
          <div className="lg:col-span-6">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-muted">
              Haute Parfumerie &bull; Grasse
            </p>
            <h1 className="font-serif text-4xl leading-[1.06] font-normal tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Quiet Architecture in Botanical Scent.
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
              Small-batch extraits composed from rare absolutes for lingering skin presence.
            </p>

            <div className="mt-9">
              <a
                href="#collection"
                onClick={handleScrollToCollection}
                className="inline-flex items-center gap-3 bg-ink px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-neutral-800"
              >
                <span>Shop Collection</span>
                <ArrowDownRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Minimalist Flacon Showcase (#E6E9EC Cool Silver-Mist Surface) */}
          <div className="lg:col-span-6">
            <div className="aspect-[5/4] w-full overflow-hidden bg-surface p-8 sm:p-12">
              <img
                src="/images/hero/atelier-bottle.svg"
                alt="The Blend Lab signature extrait flacon"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
