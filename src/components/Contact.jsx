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
    <section id="contact" className="py-24 md:py-32 px-6 md:px-10 bg-forest text-beige">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14">
        <Reveal>
          <p className="label-text text-gold mb-3">Visit or Reach Out</p>
          <h2 className="display-text text-4xl md:text-5xl font-medium">Contact Us</h2>

          <div className="mt-8 space-y-5 text-beige/85">
            <p className="leading-relaxed max-w-sm">
              Shop No-4, The Fruit Edit Shop, Silver Classic, Amin Marg, opp.
              Bharat Petrol Pump, Bharatvan Society, Nalanda Society, Rajkot,
              Gujarat 360001
            </p>
            <p>099989 65707</p>
            <p className="label-text text-beige/60">Open daily &middot; closes 11:30 pm</p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="tel:09998965707"
                className="px-5 py-2.5 rounded-full border border-beige/40 label-text hover:bg-beige hover:text-forest transition-colors duration-300"
              >
                Call
              </a>
              <a
                href="https://wa.me/919998965707"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-full bg-gold text-forest label-text hover:bg-beige transition-colors duration-300"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-10 aspect-video rounded-2xl overflow-hidden border border-beige/20">
            <iframe
              title="The Fruit Edit location"
              className="w-full h-full"
              loading="lazy"
              src="https://maps.google.com/maps?q=The%20Fruit%20Edit%20Rajkot&t=&z=15&ie=UTF8&iwloc=&output=embed"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="bg-beige/10 rounded-2xl p-8 border border-beige/15">
            <label className="label-text block mb-2 text-beige/70">Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-transparent border-b border-beige/30 py-3 mb-6 outline-none focus:border-gold transition-colors"
              placeholder="Your name"
            />
            <label className="label-text block mb-2 text-beige/70">Message</label>
            <textarea
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full bg-transparent border-b border-beige/30 py-3 mb-8 outline-none focus:border-gold transition-colors resize-none"
              placeholder="Tell us what you're looking for"
            />
            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-gold text-forest label-text hover:bg-beige transition-colors duration-300"
            >
              {sent ? 'Message noted' : 'Send message'}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
