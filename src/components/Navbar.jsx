import { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Flame, Phone, Mail } from 'lucide-react';

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "PRICING", href: "/pricing" },
  { label: "SETUP GUIDE", href: "/setup" },
  { label: "BLOG", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "CONTACT US", href: "/contact" }
];

// NAVBAR ROOT CAUSE (fixed in round 4):
// The old navbar tied its colours to scroll position — transparent bar with
// WHITE text/links when the page was at scroll position 0. That only works
// on the homepage, where a dark navy hero sits behind the bar. On every
// other route (/pricing, /setup, /blog, /faq, /contact, /about, /terms,
// /privacy) the page background is white and there is no hero, so the
// navbar rendered white text on a white page — invisible links and logo.
// The fix: the bar is ALWAYS a solid white bar with dark navy text, on
// every route and at every scroll position. Scroll state now only deepens
// the shadow. The bar is `sticky` (in flow) instead of `fixed`, so page
// content is never hidden underneath it and no pt-* hacks are needed.
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentPath = (typeof window !== 'undefined' ? window.location.pathname.replace(/\/$/, '') : '') || '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled((window.scrollY || document.documentElement.scrollTop) > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href) => currentPath === href;

  return (
    <>
      <nav
        className={`sticky top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${scrolled
            ? 'shadow-[0_8px_30px_rgba(10,37,64,0.10)] border-b border-slate-200'
            : 'shadow-[0_1px_0_rgba(10,37,64,0.06)]'
          }`}
      >
        <AnimatePresence>
          {!scrolled && (
            <Motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="w-full bg-white border-b border-slate-200/70"
            >
              <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-2 flex justify-end gap-6 text-xs text-slate-500">
                <a href="tel:+15187340930" className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
                  <Phone size={11} /> +1 (518) 734-0930
                </a>
                <a href="mailto:lumonstudios2026@gmail.com" className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
                  <Mail size={11} /> lumonstudios2026@gmail.com
                </a>
              </div>
            </Motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-center w-full max-w-[1440px] mx-auto">
          <div className="w-full flex items-center justify-between px-6 sm:px-8 lg:px-12 py-4">
            <a href="/" className="flex items-center gap-3 group relative z-50">
              <Motion.div
                whileHover={{ scale: 1.05 }}
                className="w-10 h-10 shape-tile bg-gradient-to-br from-blue-600 to-sky-500 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.3)] group-hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] transition-all"
              >
                <Flame size={20} className="text-white" />
              </Motion.div>
              <div className="leading-tight">
                <span className="block text-[#0A2540] font-black text-sm tracking-tight">FIRESTICK</span>
                <span className="hidden lg:block text-blue-600 text-[8px] font-bold tracking-[0.2em] uppercase">Sky Glass • 4K • 8K</span>
              </div>
            </a>

            <div className="hidden md:flex items-center gap-5 xl:gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={`text-xs ${isActive(link.href) ? 'text-blue-600' : 'text-slate-600 hover:text-[#0A2540]'} font-bold tracking-wider relative group uppercase`}
                >
                  {link.label}
                  <span className={`absolute -bottom-1.5 left-0 h-0.5 bg-blue-600 transition-all duration-300 ${isActive(link.href) ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                </a>
              ))}

              <Motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/pricing"
                className="bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold text-xs uppercase tracking-wider px-4 lg:px-6 py-2.5 shape-btn-sm whitespace-nowrap drop-shadow-[0_0_16px_rgba(59,130,246,0.35)] hover:drop-shadow-[0_0_24px_rgba(59,130,246,0.55)] transition-all"
              >
                Get Started
              </Motion.a>
            </div>

            <button
              className="md:hidden relative z-50 w-10 h-10 shape-btn-sm bg-gradient-to-br from-blue-600 to-sky-500 flex flex-col items-center justify-center gap-[5px] drop-shadow-[0_0_14px_rgba(37,99,235,0.4)]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              <span className={`block h-[2px] w-5 bg-white transition-all duration-300 ${mobileMenuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
              <span className={`block h-[2px] w-5 bg-white transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-[2px] w-5 bg-white transition-all duration-300 ${mobileMenuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <Motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-none md:backdrop-blur-2xl flex flex-col justify-center items-center md:hidden"
          >
            <div className="flex flex-col items-center gap-8 w-full px-8">
              {navLinks.map((link) => (
                <Motion.a
                  key={link.label}
                  whileHover={{ scale: 1.1 }}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-2xl font-black ${isActive(link.href) ? 'text-blue-600' : 'text-slate-600 hover:text-[#0A2540]'} uppercase tracking-widest`}
                >
                  {link.label}
                </Motion.a>
              ))}
              <Motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-6 w-full text-center bg-gradient-to-r from-blue-600 to-blue-500 text-white font-black text-lg uppercase tracking-widest px-8 py-4 shape-btn drop-shadow-[0_0_24px_rgba(59,130,246,0.35)]"
              >
                Get Started
              </Motion.a>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
