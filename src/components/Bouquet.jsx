import Reveal from './Reveal'

const BOUQUETS = [
  { name: 'The Classic Edit', note: 'Grapes, berries, citrus, wrapped kraft-style' },
  { name: 'Exotic Bloom', note: 'Dragon fruit, rambutan, kiwi, floral accents' },
  { name: 'Celebration Bunch', note: 'Full-size, ribboned, gift-ready' },
]

export default function Bouquet() {
  return (
    <section id="bouquet" className="py-24 md:py-32 px-6 md:px-10 bg-beige-dark/50">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <p className="label-text text-pomegranate mb-3">Gifting</p>
          <h2 className="display-text text-forest text-4xl md:text-5xl font-medium max-w-lg">
            Fruit bouquets for every occasion
          </h2>
        </Reveal>

        <div className="mt-14 flex flex-col gap-16">
          {BOUQUETS.map((b, i) => (
            <Reveal key={b.name} delay={i * 0.06}>
              <div
                className={`flex flex-col md:flex-row items-center gap-8 md:gap-14 ${
                  i % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="w-full md:w-1/2 aspect-[5/4] rounded-2xl bg-forest/10 border border-dashed border-forest/25 flex items-center justify-center">
                  <span className="label-text text-forest/40">Client photo</span>
                </div>
                <div className="w-full md:w-1/2">
                  <h3 className="display-text text-2xl md:text-3xl text-forest">{b.name}</h3>
                  <p className="mt-3 text-forest/70 max-w-sm">{b.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
