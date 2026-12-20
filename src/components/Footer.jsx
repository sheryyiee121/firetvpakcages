import { Flame, Phone, Mail, ArrowUp, Play } from 'lucide-react'
import heroBg from '../assets/hero-bg.jpg'

export default function Footer() {
  return (
    <footer className="relative bg-[#0B1220] border-t border-white/5">
      {/* CTA Band */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1220] via-blue-600 to-sky-500" />
        <img src={heroBg} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-10" />
        <div className="relative py-14">
          <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white text-3xl sm:text-4xl font-black">Ready to Start Streaming?</h3>
              <p className="text-white/70 mt-2 text-lg">Join thousands of happy customers across the UK.</p>
            </div>
            <a
              href="/pricing"
              className="bg-white text-blue-700 font-bold px-10 py-4 shape-btn hover:bg-blue-50 hover:drop-shadow-[0_8px_24px_rgba(255,255,255,0.25)] transition-all whitespace-nowrap flex items-center gap-2.5 drop-shadow-xl"
            >
              <Play size={16} className="fill-blue-700" />
              Get Started Now
            </a>
          </div>
        </div>
      </div>

      {/* Footer content */}
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 shape-tile bg-gradient-to-br from-blue-500 to-sky-400 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                <Flame size={22} className="text-white" />
              </div>
              <div className="leading-tight">
                <span className="block text-white font-black text-base tracking-tight">FIRESTICK</span>
                <span className="block text-blue-300 text-[9px] font-bold tracking-[0.2em] uppercase">Sky Glass • 4K • 8K</span>
              </div>
            </div>
            <p className="text-[#94A3B8] text-sm leading-relaxed max-w-xs">
              Firestick and Sky Glass streaming packages for compatible devices. Check current plan details for supported content, apps and picture quality.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5 text-xs uppercase tracking-[0.2em]">Quick Links</h4>
            <ul className="space-y-3.5">
              {[
                { label: 'Home', href: '/' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'Blog', href: '/blog' },
                { label: 'Contact', href: '/contact' },
              ].map(item => (
                <li key={item.label}>
                  <a href={item.href} className="text-[#94A3B8] hover:text-blue-300 transition-colors text-sm font-medium">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5 text-xs uppercase tracking-[0.2em]">Legal</h4>
            <ul className="space-y-3.5">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'FAQ', href: '/faq' },
                { label: 'Terms & Conditions', href: '/terms' },
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Refund Policy', href: '/refund-policy' },
              ].map(item => (
                <li key={item.label}>
                  <a href={item.href} className="text-[#94A3B8] hover:text-blue-300 transition-colors text-sm font-medium">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5 text-xs uppercase tracking-[0.2em]">Contact</h4>
            <ul className="space-y-3.5">
              <li>
                <a href="tel:+447425302788" className="flex items-center gap-2.5 text-[#94A3B8] hover:text-blue-300 transition-colors text-sm font-medium">
                  <Phone size={14} /> +44 7425 302788
                </a>
              </li>
              <li>
                <a href="mailto:lumonstudios2026@gmail.com" className="flex items-center gap-2.5 text-[#94A3B8] hover:text-blue-300 transition-colors text-sm font-medium">
                  <Mail size={14} /> lumonstudios2026@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#94A3B8] text-sm">
            Copyright &copy; 2026 Firestick Packages UK — Sky Glass • Fire TV • 4K • 8K IPTV. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 shape-tile bg-white/5 border border-white/10 flex items-center justify-center hover:border-blue-400/40 hover:bg-blue-500/10 transition-all"
            aria-label="Scroll to top of page"
          >
            <ArrowUp size={16} className="text-[#94A3B8]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
