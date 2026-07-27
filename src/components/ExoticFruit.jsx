import Reveal from './Reveal'

const FRUITS = [
  { name: 'Dragon Fruit', note: 'Vietnam-grade, hand-scooped' },
  { name: 'Rambutan', note: 'Sweet, thorn-skinned, seasonal' },
  { name: 'Mangosteen', note: 'The queen of fruits' },
  { name: 'Kiwi Gold', note: 'Golden-fleshed, low acid' },
  { name: 'Passionfruit', note: 'Tart pulp, aromatic seeds' },
  { name: 'Lychee', note: 'Floral, delicate, chilled' },
]

export default function ExoticFruit() {
  return (
    <section id="exotic-fruit" className="py-20 sm:py-24 md:py-32 px-5 sm:px-8 md:px-10 bg-beige">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <p className="label-text text-pomegranate mb-3">Sourced &amp; Selected</p>
          <h2 className="display-text text-forest text-3xl sm:text-4xl md:text-5xl font-medium max-w-lg">
            Exotic fruit, chosen one crate at a time
          </h2>
        </Reveal>

        <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FRUITS.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.08} className="max-w-sm sm:max-w-none mx-auto w-full">
              <div className="group relative rounded-2xl bg-beige-dark/60 border border-forest/10 p-6 h-full transition-colors duration-300 hover:bg-forest hover:border-forest">
                <div className="aspect-[4/3] rounded-xl bg-forest/10 border border-dashed border-forest/25 flex items-center justify-center mb-5 group-hover:border-beige/30 group-hover:bg-beige/10 transition-colors duration-300">
                  <span className="label-text text-forest/40 group-hover:text-beige/50">
                    Client photo
                  </span>
                </div>
                <h3 className="display-text text-xl text-forest group-hover:text-beige transition-colors duration-300">
                  {f.name}
                </h3>
                <p className="text-sm mt-1 text-forest/60 group-hover:text-beige/70 transition-colors duration-300">
                  {f.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
