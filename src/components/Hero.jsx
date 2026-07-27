import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Signature moment: a citrus cross-section drawn in SVG splits open as the
// user scrolls past the hero, like a fruit being sliced to reveal what's inside.
export default function Hero() {
  const sectionRef = useRef(null)
  const leftRef = useRef(null)
  const rightRef = useRef(null)
  const coreRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=90%',
          scrub: 0.6,
        },
      })
      tl.to(leftRef.current, { xPercent: -18, rotate: -6, ease: 'none' }, 0)
      tl.to(rightRef.current, { xPercent: 18, rotate: 6, ease: 'none' }, 0)
      tl.to(coreRef.current, { opacity: 1, scale: 1, ease: 'none' }, 0)
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100dvh] h-screen min-h-[560px] flex items-center justify-center overflow-hidden bg-beige pt-12 sm:pt-0"
    >
      {/* segment texture lines revealed at center */}
      <div
        ref={coreRef}
        className="absolute inset-0 flex items-center justify-center opacity-0 scale-90"
      >
        <svg viewBox="0 0 400 400" className="w-[85vw] sm:w-[70vw] max-w-md">
          {Array.from({ length: 10 }).map((_, i) => (
            <line
              key={i}
              x1="200"
              y1="200"
              x2={200 + 190 * Math.cos((i * Math.PI * 2) / 10)}
              y2={200 + 190 * Math.sin((i * Math.PI * 2) / 10)}
              stroke="#d9a441"
              strokeWidth="1.5"
              opacity="0.5"
            />
          ))}
          <circle cx="200" cy="200" r="34" fill="#b23a2e" opacity="0.85" />
        </svg>
      </div>

      {/* left half */}
      <div
        ref={leftRef}
        className="absolute inset-y-0 left-0 w-1/2 flex items-center justify-end"
      >
        <svg viewBox="0 0 200 400" className="h-[55vh] sm:h-[70vh] max-h-[560px]" preserveAspectRatio="xMaxYMid meet">
          <path d="M200,20 A180,180 0 0,0 200,380 Z" fill="#6abf69" />
          <path d="M200,45 A155,155 0 0,0 200,355 Z" fill="#f4efe4" />
        </svg>
      </div>

      {/* right half */}
      <div
        ref={rightRef}
        className="absolute inset-y-0 right-0 w-1/2 flex items-center justify-start"
      >
        <svg viewBox="0 0 200 400" className="h-[55vh] sm:h-[70vh] max-h-[560px]" preserveAspectRatio="xMinYMid meet">
          <path d="M0,20 A180,180 0 0,1 0,380 Z" fill="#6abf69" />
          <path d="M0,45 A155,155 0 0,1 0,355 Z" fill="#f4efe4" />
        </svg>
      </div>

      {/* copy */}
      <div className="relative z-10 text-center px-5 sm:px-6">
        <p className="label-text text-forest mb-4 sm:mb-5 text-[11px] sm:text-xs font-bold tracking-widest" style={{textShadow: '0 0 12px #6abf6980', letterSpacing: '0.22em'}}>
          Rajkot, Gujarat &middot; Est. Fruit Parlor
        </p>
        <h1 className="display-text text-forest text-4xl sm:text-6xl md:text-7xl font-bold leading-[1.08] tracking-tight">
          The Fruit
          <br />
          <span className="italic text-pomegranate">Edit</span>
        </h1>
        <p className="mt-4 sm:mt-6 max-w-md mx-auto text-forest/80 text-sm sm:text-base md:text-lg px-2">
          Exotic fruit, cut and composed the way it deserves to be.
        </p>
        <div className="mt-8 sm:mt-10 flex items-center justify-center gap-2 text-forest/60">
          <span className="label-text text-[11px] sm:text-xs">Scroll to explore</span>
          <span className="inline-block animate-bounce">&darr;</span>
        </div>
      </div>
    </section>
  )
}
