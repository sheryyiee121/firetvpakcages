import { useState } from 'react'
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react'
import { openWhatsApp } from '../lib/whatsapp'
import heroBg from '../assets/hero-bg.jpg'

function buildInquiryMessage({ name, email, message }) {
  return [
    '*Website — subscription / inquiry*',
    '',
    `*Name:* ${name}`,
    `*Email:* ${email}`,
    '',
    '*Message:*',
    message,
  ].join('\n')
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    openWhatsApp(buildInquiryMessage(form))
  }

  return (
    <section id="contact" className="relative py-28 bg-[#F6F8FB] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          loading="lazy"
          decoding="async"
          width={800}
          height={533}
          className="w-full h-full object-cover opacity-[0.04]"
        />
      </div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[180px]" />

      <div className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 shape-chip bg-blue-500/10 border border-blue-500/25 mb-6">
            <MessageCircle size={14} className="text-blue-600" />
            <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">Get In Touch</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#0A2540] mb-5">
            Contact{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">Us</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed">
              Fill the form and tap Subscribe — we&apos;ll open WhatsApp with your details so you can chat with our team right away.
            </p>
            <div className="space-y-6">
              {[
                { icon: Phone, label: 'WhatsApp / Phone', value: '+1 (518) 734-0930', href: 'tel:+15187340930' },
                { icon: Mail, label: 'Email', value: 'lumonstudios2026@gmail.com', href: 'mailto:lumonstudios2026@gmail.com' },
                { icon: MapPin, label: 'Location', value: 'United Kingdom', href: null },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="w-14 h-14 shape-tile bg-blue-500/10 border border-blue-500/15 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/15 group-hover:border-blue-500/25 transition-colors">
                    <item.icon size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <div className="text-slate-600 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="text-[#0A2540] hover:text-blue-600 transition-colors font-medium text-lg">
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-[#0A2540] font-medium text-lg">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Trust image */}
            <div className="mt-10 shape-card overflow-hidden border border-slate-200">
              <img
                src="https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=480&q=70&auto=format&fit=crop"
                alt="Customer support"
                loading="lazy"
                decoding="async"
                width={480}
                height={192}
                className="w-full h-48 object-cover opacity-60"
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-white shape-card p-8 border border-slate-200 shadow-sm backdrop-blur-sm">
            <div className="space-y-5">
              <div>
                <label className="block text-slate-600 text-sm font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 shape-media px-5 py-3.5 text-[#0A2540] placeholder-[#94A3B8] focus:border-blue-500/40 focus:outline-none focus:shadow-[0_0_0_3px_rgba(37,99,235,0.1)] transition-all"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-600 text-sm font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 shape-media px-5 py-3.5 text-[#0A2540] placeholder-[#94A3B8] focus:border-blue-500/40 focus:outline-none focus:shadow-[0_0_0_3px_rgba(37,99,235,0.1)] transition-all"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-600 text-sm font-medium mb-2">Message</label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 shape-media px-5 py-3.5 text-[#0A2540] placeholder-[#94A3B8] focus:border-blue-500/40 focus:outline-none focus:shadow-[0_0_0_3px_rgba(37,99,235,0.1)] transition-all resize-none"
                  placeholder="Tell us what you need..."
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 shape-btn flex items-center justify-center gap-2.5 drop-shadow-[0_4px_16px_rgba(37,211,102,0.25)] hover:drop-shadow-[0_6px_22px_rgba(37,211,102,0.35)] transition-all duration-300"
              >
                <MessageCircle size={18} className="shrink-0" />
                Subscribe on WhatsApp
              </button>
              <p className="text-center text-slate-600 text-xs">
                Opens WhatsApp with your name, email, and message pre-filled.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
