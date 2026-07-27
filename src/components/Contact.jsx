import { useState } from 'react'
import Reveal from './Reveal'

export default function Contact() {
  const [form, setForm] = useState({ name: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="py-20 sm:py-24 md:py-32 px-5 sm:px-8 md:px-10 bg-forest text-beige">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
        <Reveal>
          <p className="label-text text-gold mb-3">Visit or Reach Out</p>
          <h2 className="display-text text-3xl sm:text-4xl md:text-5xl font-medium">Contact Us</h2>

          <div className="mt-6 sm:mt-8 space-y-4 sm:space-y-5 text-beige/85">
            <p className="leading-relaxed max-w-sm text-sm sm:text-base">
              Shop No-4, The Fruit Edit Shop, Silver Classic, Amin Marg, opp.
              Bharat Petrol Pump, Bharatvan Society, Nalanda Society, Rajkot,
              Gujarat 360001
            </p>
            <p className="text-sm sm:text-base font-medium">099989 65707</p>
            <p className="label-text text-beige/60 text-xs">Open daily &middot; closes 11:30 pm</p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="tel:09998965707"
                className="px-6 py-3 rounded-full border border-beige/40 label-text text-xs hover:bg-beige hover:text-forest transition-colors duration-300 min-h-[44px] flex items-center justify-center"
              >
                Call
              </a>
              <a
                href="https://wa.me/919998965707"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-full bg-gold text-forest label-text text-xs font-semibold hover:bg-beige transition-colors duration-300 min-h-[44px] flex items-center justify-center"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 aspect-video rounded-2xl overflow-hidden border border-beige/20 shadow-lg">
            <iframe
              title="The Fruit Edit location"
              className="w-full h-full border-0"
              loading="lazy"
              src="https://maps.google.com/maps?q=The%20Fruit%20Edit%20Rajkot&t=&z=15&ie=UTF8&iwloc=&output=embed"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="bg-beige/10 rounded-2xl p-6 sm:p-8 border border-beige/15 shadow-xl">
            <label className="label-text block mb-2 text-beige/70 text-xs">Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-transparent border-b border-beige/30 py-3 mb-6 outline-none focus:border-gold transition-colors text-base text-beige placeholder-beige/40"
              placeholder="Your name"
            />
            <label className="label-text block mb-2 text-beige/70 text-xs">Message</label>
            <textarea
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full bg-transparent border-b border-beige/30 py-3 mb-8 outline-none focus:border-gold transition-colors resize-none text-base text-beige placeholder-beige/40"
              placeholder="Tell us what you're looking for"
            />
            <button
              type="submit"
              className="w-full py-4 rounded-full bg-gold text-forest label-text text-xs font-bold hover:bg-beige transition-colors duration-300 min-h-[48px] shadow-md"
            >
              {sent ? 'Message noted' : 'Send message'}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
