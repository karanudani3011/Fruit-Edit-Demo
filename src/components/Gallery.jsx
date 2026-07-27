import { motion } from 'framer-motion'
import Reveal from './Reveal'

const ITEMS = [
  { tall: true }, {}, {}, {}, { tall: true }, {},
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 sm:py-24 md:py-32 px-5 sm:px-8 md:px-10 bg-beige-dark/50">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <p className="label-text text-pomegranate mb-3">Presentation</p>
          <h2 className="display-text text-forest text-3xl sm:text-4xl md:text-5xl font-medium max-w-lg">
            The fruit gallery
          </h2>
        </Reveal>

        <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {ITEMS.map((item, i) => (
            <Reveal key={i} delay={i * 0.05} className={item.tall ? 'md:row-span-2' : ''}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className={`rounded-2xl bg-forest/10 border border-dashed border-forest/25 flex items-center justify-center overflow-hidden ${
                  item.tall ? 'h-full min-h-[260px] md:min-h-[420px]' : 'aspect-square min-h-[200px]'
                }`}
              >
                <span className="label-text text-forest/40">Gallery photo</span>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
