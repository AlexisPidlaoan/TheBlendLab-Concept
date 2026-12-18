/**
 * AtelierStory
 * Editorial three-pillar craftsmanship section using #E6E9EC Cool Silver-Mist cards.
 */
const PILLARS = [
  {
    index: '01',
    title: 'Raw Botanicals',
    body: 'Single-harvest Florentine iris rhizomes, Mysore sandalwood, and wild Mediterranean labdanum aged prior to blending.',
  },
  {
    index: '02',
    title: 'Slow Maceration',
    body: 'Each concentrate rests in temperature-controlled glass vessels for twelve weeks to unify top, heart, and base accords.',
  },
  {
    index: '03',
    title: 'Refillable Flacons',
    body: 'Heavyweight French apothecary glass finished with minimalist cotton-paper labels designed for lifetime refilling.',
  },
];

export default function AtelierStory() {
  return (
    <section id="about" className="border-t border-hairline bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-muted">
            The Atelier
          </p>
          <h2 className="font-serif text-3xl font-normal leading-snug text-ink sm:text-4xl">
            Composed without synthetic dyes, stabilizers, or superfluous ornament.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div key={pillar.index} className="bg-surface p-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
                {pillar.index}
              </p>
              <h3 className="mt-4 font-serif text-2xl font-normal text-ink">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
