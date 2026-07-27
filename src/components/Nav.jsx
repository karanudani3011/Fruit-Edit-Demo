import { useEffect, useState } from 'react'

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'exotic-fruit', label: 'Exotic Fruit' },
  { id: 'gallery', label: 'Fruit Gallery' },
  { id: 'cake', label: 'Cake' },
  { id: 'bouquet', label: 'Bouquet' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleClick = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-beige/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 md:px-10 py-3.5 sm:py-4">
        <a
          href="#home"
          onClick={handleClick('home')}
          className="display-text text-xl sm:text-2xl font-medium tracking-tight text-forest"
        >
          The Fruit Edit
        </a>

        {/* Desktop menu */}
        <ul className="hidden lg:flex items-center gap-8">
          {LINKS.slice(1).map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={handleClick(l.id)}
                className={`label-text transition-colors duration-300 ${
                  active === l.id ? 'text-pomegranate font-semibold' : 'text-forest/70 hover:text-forest'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden p-2 -mr-2 text-forest focus:outline-none flex items-center gap-2 label-text text-xs"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <span>{open ? 'CLOSE' : 'MENU'}</span>
          <div className="w-5 h-4 flex flex-col justify-between items-center">
            <span
              className={`w-full h-0.5 bg-forest transition-transform duration-300 ${
                open ? 'rotate-45 translate-y-[7px]' : ''
              }`}
            />
            <span
              className={`w-full h-0.5 bg-forest transition-opacity duration-300 ${
                open ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`w-full h-0.5 bg-forest transition-transform duration-300 ${
                open ? '-rotate-45 -translate-y-[7px]' : ''
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[57px] bottom-0 bg-beige/98 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between px-6 py-8 overflow-y-auto ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ height: 'calc(100dvh - 57px)' }}
      >
        <ul className="flex flex-col gap-2">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={handleClick(l.id)}
                className={`flex items-center justify-between py-3.5 px-4 rounded-xl text-lg font-medium transition-colors ${
                  active === l.id
                    ? 'bg-forest text-beige font-semibold'
                    : 'text-forest/80 hover:bg-forest/5'
                }`}
              >
                <span>{l.label}</span>
                {active === l.id && <span className="text-xs label-text text-gold">●</span>}
              </a>
            </li>
          ))}
        </ul>

        <div className="pt-6 border-t border-forest/10 text-center">
          <p className="label-text text-xs text-forest/60">Rajkot, Gujarat</p>
          <a
            href="tel:09998965707"
            className="inline-block mt-3 px-6 py-2.5 rounded-full bg-forest text-beige label-text text-xs"
          >
            Call: 099989 65707
          </a>
        </div>
      </div>
    </header>
  )
}
