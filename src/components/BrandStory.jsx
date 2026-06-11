import { useReveal } from '../hooks/useReveal.js'

export default function BrandStory() {
  const scope = useReveal()

  return (
    <section id="story" ref={scope} className="section-pad">
      <div className="container-max grid items-center gap-12 md:grid-cols-5">
        {/* Decorative panel */}
        <div className="reveal md:col-span-2">
          <div className="card relative aspect-[4/5] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-chile/30 via-charcoal-700 to-charcoal-900" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-28 w-28 items-center justify-center rounded-full border-2 border-gold/70 font-display text-3xl font-bold text-gold">
                  est.
                </div>
                <p className="px-8 font-display text-lg italic text-cream">
                  “Una receta de familia, hecha con cariño.”
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="md:col-span-3">
          <span className="eyebrow reveal">Nuestra historia</span>
          <h2 className="reveal font-display text-4xl font-bold text-cream sm:text-5xl">
            Born in a home kitchen,
            <span className="text-gold"> made to share.</span>
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-cream-dim">
            <p className="reveal">
              Machita started the way the best things do — at a family table.
              A small, local, homemade salsa macha brand inspired by the women
              who raised us, the traditions they carried, and the fire they
              cooked with.
            </p>
            <p className="reveal">
              Every batch is toasted slowly and made by hand in small
              quantities, using chiles, garlic, nuts and seeds. No factory, no
              shortcuts — just real flavor, the way our familia has always made
              it.
            </p>
            <p className="reveal font-display text-xl italic text-gold">
              Hecha con fuego. Hecha con fuerza.
            </p>
          </div>

          <div className="reveal mt-8 flex flex-wrap gap-3 text-sm">
            {['Small batch', 'Family recipe', 'Locally made', 'No preservatives'].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-gold/25 bg-charcoal-700/50 px-4 py-1.5 text-cream-dim"
                >
                  {tag}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
