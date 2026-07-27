import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 md:py-32 px-5 sm:px-8 md:px-10 bg-beige">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 md:gap-16 items-center">
        <Reveal>
          <div className="aspect-[4/3] sm:aspect-[4/5] rounded-2xl bg-forest/10 border border-dashed border-forest/25 flex items-center justify-center max-w-lg mx-auto md:max-w-none">
            <span className="label-text text-forest/40">Shop / owner photo</span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="label-text text-pomegranate mb-3">About Us</p>
          <h2 className="display-text text-forest text-3xl sm:text-4xl md:text-5xl font-medium">
            Fruit, edited to its best self
          </h2>
          <p className="mt-4 sm:mt-6 text-forest/75 leading-relaxed max-w-md text-sm sm:text-base">
            The Fruit Edit started with a simple idea: fruit deserves the same
            care as any other craft. Every bowl, cake, and bouquet that leaves
            our counter in Rajkot is cut, arranged, and sourced with an eye for
            freshness and presentation &mdash; nothing rushed, nothing generic.
          </p>

          <div className="mt-8 sm:mt-10 flex items-center gap-5 sm:gap-6">
            <div className="stamp w-18 h-18 sm:w-20 sm:h-20 flex flex-col items-center justify-center shrink-0">
              <span className="display-text text-forest text-lg sm:text-xl leading-none">4.7</span>
              <span className="label-text text-forest/60 text-[8px] sm:text-[9px] mt-1">rating</span>
            </div>
            <div className="text-xs sm:text-sm text-forest/70">
              <p className="font-semibold text-forest">Trusted by 75+ reviewers</p>
              <p className="mt-0.5">Open daily &middot; closes 11:30 pm</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
