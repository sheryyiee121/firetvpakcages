import { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Flame, Phone, Mail } from 'lucide-react';

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "PRICING", href: "/pricing" },
  { label: "SETUP GUIDE", href: "/setup" },
  { label: "BLOG", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "CONTACT US", href: "/contact" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled((window.scrollY || document.documentElement.scrollTop) > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'pt-4 px-4 sm:px-6' : 'pt-0 px-0'
          }`}
      >
        <AnimatePresence>
          {!scrolled && (
            <Motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="w-full bg-[#0E0719]/50 backdrop-blur-md border-b border-white/5"
            >
              <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-2 flex justify-end gap-6 text-xs text-[#C9BFE6]">
                <a href="tel:+15187340930" className="flex items-center gap-1.5 hover:text-fuchsia-300 transition-colors">
                  <Phone size={11} /> +1 (518) 734-0930
                </a>
                <a href="mailto:lumonstudios2026@gmail.com" className="flex items-center gap-1.5 hover:text-fuchsia-300 transition-colors">
                  <Mail size={11} /> lumonstudios2026@gmail.com
                </a>
              </div>
            </Motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-center w-full max-w-[1440px] mx-auto">
          <div
            className={`w-full flex items-center justify-between transition-all duration-500 overflow-hidden ${scrolled
                ? 'bg-[#0E0719]/85 backdrop-blur-none md:backdrop-blur-xl border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.5)] rounded-full px-6 py-3 max-w-5xl'
                : 'bg-transparent px-6 sm:px-8 lg:px-12 py-5'
              }`}
          >
            <a href="/" className="flex items-center gap-3 group relative z-50">
              <Motion.div
                whileHover={{ scale: 1.05 }}
                className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center shadow-[0_0_20px_rgba(192,38,211,0.3)] group-hover:shadow-[0_0_30px_rgba(192,38,211,0.6)] transition-all"
              >
                <Flame size={20} className="text-white" />
              </Motion.div>
              <div className="leading-tight">
                <span className="block text-white font-black text-sm tracking-tight">FIRESTICK</span>
                <span className="block text-fuchsia-300 text-[8px] font-bold tracking-[0.2em] uppercase">Sky Glass • 4K • 8K</span>
              </div>
            </a>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs text-[#E3DCF5] hover:text-white font-bold tracking-wider relative group uppercase"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-fuchsia-600 group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}

              <Motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/pricing"
                className="bg-gradient-to-r from-violet-600 to-pink-500 text-white font-bold text-xs uppercase tracking-wider px-6 py-2.5 rounded-full shadow-[0_0_20px_rgba(217,70,239,0.3)] hover:shadow-[0_0_30px_rgba(217,70,239,0.5)] transition-all"
              >
                Get Started
              </Motion.a>
            </div>

            <button
              className="md:hidden relative z-50 p-2 text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              <AnimatePresence mode="wait">
                {mobileMenuOpen ? (
                  <Motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                    <X size={24} />
                  </Motion.div>
                ) : (
                  <Motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                    <Menu size={24} />
                  </Motion.div>
                )}
              </AnimatePresence>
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
            className="fixed inset-0 z-40 bg-[#0E0719]/95 backdrop-blur-none md:backdrop-blur-2xl flex flex-col justify-center items-center md:hidden"
          >
            <div className="flex flex-col items-center gap-8 w-full px-8">
              {navLinks.map((link) => (
                <Motion.a
                  key={link.label}
                  whileHover={{ scale: 1.1 }}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-black text-[#E3DCF5] hover:text-white uppercase tracking-widest"
                >
                  {link.label}
                </Motion.a>
              ))}
              <Motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-6 w-full text-center bg-gradient-to-r from-violet-600 to-pink-500 text-white font-black text-lg uppercase tracking-widest px-8 py-4 rounded-3xl shadow-[0_0_30px_rgba(217,70,239,0.3)]"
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
