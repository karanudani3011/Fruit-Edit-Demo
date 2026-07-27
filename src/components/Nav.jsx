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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-beige/90 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        <a
          href="#home"
          onClick={handleClick('home')}
          className="display-text text-xl md:text-2xl font-medium tracking-tight text-forest"
        >
          The Fruit Edit
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {LINKS.slice(1).map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={handleClick(l.id)}
                className={`label-text transition-colors duration-300 ${
                  active === l.id ? 'text-pomegranate' : 'text-forest/70 hover:text-forest'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="lg:hidden text-forest label-text"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>

      {open && (
        <ul className="lg:hidden flex flex-col gap-1 px-6 pb-6 bg-beige/95 backdrop-blur-md">
          {LINKS.slice(1).map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={handleClick(l.id)}
                className="block py-2.5 label-text text-forest/80 border-b border-forest/10"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
