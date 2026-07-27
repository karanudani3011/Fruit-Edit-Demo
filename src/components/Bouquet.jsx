import Reveal from './Reveal'

const BOUQUETS = [
  { name: 'The Classic Edit', note: 'Grapes, berries, citrus, wrapped kraft-style' },
  { name: 'Exotic Bloom', note: 'Dragon fruit, rambutan, kiwi, floral accents' },
  { name: 'Celebration Bunch', note: 'Full-size, ribboned, gift-ready' },
]

export default function Bouquet() {
  return (
    <section id="bouquet" className="py-20 sm:py-24 md:py-32 px-5 sm:px-8 md:px-10 bg-beige-dark/50">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <p className="label-text text-pomegranate mb-3">Gifting</p>
          <h2 className="display-text text-forest text-3xl sm:text-4xl md:text-5xl font-medium max-w-lg">
            Fruit bouquets for every occasion
          </h2>
        </Reveal>

        <div className="mt-12 sm:mt-14 flex flex-col gap-10 sm:gap-14 md:gap-16">
          {BOUQUETS.map((b, i) => (
            <Reveal key={b.name} delay={i * 0.06}>
              <div
                className={`flex flex-col md:flex-row items-center gap-6 sm:gap-8 md:gap-14 ${
                  i % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="w-full md:w-1/2 aspect-[4/3] sm:aspect-[5/4] rounded-2xl bg-forest/10 border border-dashed border-forest/25 flex items-center justify-center">
                  <span className="label-text text-forest/40">Client photo</span>
                </div>
                <div className="w-full md:w-1/2 text-center md:text-left">
                  <h3 className="display-text text-xl sm:text-2xl md:text-3xl text-forest">{b.name}</h3>
                  <p className="mt-2 sm:mt-3 text-forest/70 max-w-sm mx-auto md:mx-0 text-sm sm:text-base">{b.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
