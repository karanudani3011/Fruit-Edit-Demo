import { useState } from 'react'
import Reveal from './Reveal'

const CAKES = [
  {
    name: 'Fruit Tower Arrangement',
    note: 'Exotic fruit tower with orchids & greens',
    price: '₹1,300',
    img: '/cakes/cake1.png',
    tag: 'Bestseller',
    emoji: '🌸',
  },
  {
    name: 'Classic Layered Fruit Cake',
    note: 'Grapes, dragon fruit, kiwi & citrus layers',
    price: '₹2,700',
    img: '/cakes/cake2.png',
    tag: 'Popular',
    emoji: '🍇',
  },
  {
    name: 'Premium Fruit Cake',
    note: 'Watermelon base, mango, apple & dragon fruit',
    price: '₹3,800',
    img: '/cakes/cake3.png',
    tag: 'Premium',
    emoji: '🍉',
  },
  {
    name: 'Concept Special Cake',
    note: 'Artisan tiered cake with mango rose topper',
    price: '₹12,000',
    img: '/cakes/cake4.jpeg',
    tag: 'Signature',
    emoji: '🥭',
  },
  {
    name: 'Floral Fruit Dome',
    note: 'Grape dome with watermelon balls & chrysanthemums',
    price: '₹4,000',
    img: '/cakes/cake5.jpeg',
    tag: 'Special',
    emoji: '🍓',
  },
]

const gradients = [
  'linear-gradient(135deg, #2d5a27 0%, #4a7c3f 50%, #6aab5e 100%)',
  'linear-gradient(135deg, #7b2d8b 0%, #a84aad 50%, #d47ad9 100%)',
  'linear-gradient(135deg, #c0392b 0%, #e05c4b 50%, #f4876a 100%)',
  'linear-gradient(135deg, #1a6b8a 0%, #2a8fb0 50%, #4abbd4 100%)',
  'linear-gradient(135deg, #8b5e2d 0%, #b07d44 50%, #d4a86a 100%)',
]

function FlipCard({ c, i }) {
  const [isFlipped, setIsFlipped] = useState(false)

  const handleCardClick = (e) => {
    // If clicking directly on the "Order Now" button on back side, let link navigate
    if (e.target.closest('.flip-order-btn')) {
      return
    }
    setIsFlipped((prev) => !prev)
  }

  return (
    <div
      onClick={handleCardClick}
      className={`flip-card-wrap ${isFlipped ? 'is-flipped' : ''}`}
      style={{
        perspective: '1000px',
        width: '100%',
        aspectRatio: '3/4',
        cursor: 'pointer',
      }}
    >
      <div
        className="flip-card-inner"
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.75s cubic-bezier(0.4, 0.2, 0.2, 1)',
          borderRadius: '20px',
          transform: isFlipped ? 'rotateY(180deg)' : undefined,
        }}
      >
        {/* ── FRONT ── */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
          }}
        >
          <img
            src={c.img}
            alt={c.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />

          {/* Price badge */}
          <div
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              background: 'rgba(255,255,255,0.92)',
              backdropFilter: 'blur(10px)',
              borderRadius: '999px',
              padding: '4px 14px',
              fontWeight: '800',
              fontSize: '0.85rem',
              color: '#2d5a27',
              boxShadow: '0 2px 12px rgba(0,0,0,0.12)',
              letterSpacing: '0.02em',
            }}
          >
            {c.price}
          </div>

          {/* Tag badge */}
          <div
            style={{
              position: 'absolute',
              top: '12px',
              left: '12px',
              background: gradients[i % gradients.length],
              borderRadius: '999px',
              padding: '4px 12px',
              fontWeight: '700',
              fontSize: '0.7rem',
              color: '#fff',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              boxShadow: '0 2px 8px rgba(0,0,0,0.18)',
            }}
          >
            {c.tag}
          </div>

          {/* Bottom overlay */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '45%',
              background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)',
              borderBottomLeftRadius: '20px',
              borderBottomRightRadius: '20px',
            }}
          />
          <div style={{ position: 'absolute', bottom: '16px', left: '16px', right: '16px' }}>
            <p
              style={{
                color: '#fff',
                fontWeight: '700',
                fontSize: '0.98rem',
                marginBottom: '3px',
                textShadow: '0 1px 4px rgba(0,0,0,0.5)',
              }}
            >
              {c.name}
            </p>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.75rem', fontWeight: '500' }}>
              Tap or hover to explore ✦
            </p>
          </div>
        </div>

        {/* ── BACK ── */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            borderRadius: '20px',
            overflow: 'hidden',
            background: gradients[i % gradients.length],
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px 18px',
            boxShadow: '0 8px 40px rgba(0,0,0,0.2)',
          }}
        >
          {/* Decorative blobs */}
          <div
            style={{
              position: 'absolute',
              top: '-50px',
              right: '-50px',
              width: '140px',
              height: '140px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.10)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '-35px',
              left: '-35px',
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)',
            }}
          />

          {/* Emoji */}
          <div
            style={{
              fontSize: '2.5rem',
              marginBottom: '10px',
              filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.25))',
            }}
          >
            {c.emoji}
          </div>

          {/* Tag pill */}
          <div
            style={{
              background: 'rgba(255,255,255,0.22)',
              borderRadius: '999px',
              padding: '3px 12px',
              fontSize: '0.68rem',
              fontWeight: '700',
              color: '#fff',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '8px',
            }}
          >
            {c.tag}
          </div>

          {/* Name */}
          <h3
            style={{
              color: '#fff',
              fontWeight: '800',
              fontSize: '1.1rem',
              textAlign: 'center',
              marginBottom: '8px',
              textShadow: '0 1px 6px rgba(0,0,0,0.25)',
              lineHeight: '1.25',
            }}
          >
            {c.name}
          </h3>

          {/* Divider */}
          <div
            style={{
              width: '32px',
              height: '3px',
              background: 'rgba(255,255,255,0.5)',
              borderRadius: '2px',
              marginBottom: '10px',
            }}
          />

          {/* Description */}
          <p
            style={{
              color: 'rgba(255,255,255,0.9)',
              fontSize: '0.8rem',
              textAlign: 'center',
              lineHeight: '1.5',
              marginBottom: '14px',
            }}
          >
            {c.note}
          </p>

          {/* Price box */}
          <div
            style={{
              background: 'rgba(255,255,255,0.20)',
              borderRadius: '12px',
              padding: '6px 20px',
              marginBottom: '14px',
            }}
          >
            <span
              style={{
                color: '#fff',
                fontWeight: '900',
                fontSize: '1.35rem',
                letterSpacing: '0.02em',
                textShadow: '0 1px 4px rgba(0,0,0,0.15)',
              }}
            >
              {c.price}
            </span>
          </div>

          {/* Order button */}
          <a
            href="#contact"
            className="flip-order-btn"
            style={{
              background: '#fff',
              borderRadius: '999px',
              padding: '10px 24px',
              fontWeight: '800',
              fontSize: '0.82rem',
              textDecoration: 'none',
              letterSpacing: '0.04em',
              boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
              display: 'inline-block',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
          >
            Order Now →
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Cake() {
  return (
    <>
      <style>{`
        @media (hover: hover) {
          .flip-card-wrap:hover .flip-card-inner {
            transform: rotateY(180deg) !important;
          }
        }
        .flip-card-wrap.is-flipped .flip-card-inner {
          transform: rotateY(180deg) !important;
        }
        .flip-order-btn {
          color: #2d5a27;
        }
        .flip-order-btn:hover {
          transform: scale(1.06) !important;
          box-shadow: 0 6px 22px rgba(0,0,0,0.25) !important;
        }
      `}</style>

      <section id="cake" className="py-20 sm:py-24 md:py-32 px-5 sm:px-8 md:px-10 bg-beige">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <p className="label-text text-pomegranate mb-3">Made Fresh</p>
            <h2 className="display-text text-forest text-3xl sm:text-4xl md:text-5xl font-medium max-w-lg">
              Fruit cakes, layered with care
            </h2>
            <p style={{ color: '#666', marginTop: '10px', fontSize: '0.88rem' }}>
              Tap or hover over any cake to flip & explore ✦
            </p>
          </Reveal>

          {/* Row 1 — 3 cards */}
          <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {CAKES.slice(0, 3).map((c, i) => (
              <Reveal key={c.name} delay={i * 0.08} className="max-w-sm sm:max-w-none mx-auto w-full">
                <FlipCard c={c} i={i} />
              </Reveal>
            ))}
          </div>

          {/* Row 2 — 2 cards centered */}
          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-3xl mx-auto">
            {CAKES.slice(3).map((c, i) => (
              <Reveal key={c.name} delay={(i + 3) * 0.08} className="max-w-sm sm:max-w-none mx-auto w-full">
                <FlipCard c={c} i={i + 3} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <p className="label-text text-forest/50 mt-10 sm:mt-12 text-center text-xs">
              Contact us for orders &middot; custom sizes available
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
