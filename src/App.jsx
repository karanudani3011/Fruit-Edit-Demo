import { useLenis } from './hooks/useLenis'
import Nav from './components/Nav'
import Hero from './components/Hero'
import ExoticFruit from './components/ExoticFruit'
import Gallery from './components/Gallery'
import Cake from './components/Cake'
import Bouquet from './components/Bouquet'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useLenis()

  return (
    <div className="bg-beige">
      <Nav />
      <Hero />
      <ExoticFruit />
      <Gallery />
      <Cake />
      <Bouquet />
      <About />
      <Contact />
      <Footer />
    </div>
  )
}
