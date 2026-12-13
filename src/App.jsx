import { lazy, Suspense, useEffect } from 'react'
import SeoHead from './components/SeoHead'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Sliders from './components/Sliders'
import Trending from './components/Trending'
import Features from './components/Features'
import FireStick from './components/FireStick'
import Pricing from './components/Pricing'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import { initSpaPageViews } from './lib/analytics'

// Only off-homepage routes stay lazy. Homepage sections must ship with the first JS
// bundle: iOS Safari/Chrome (WebKit) can stall a React.lazy() chunk waterfall for
// minutes, which left navbar + hero visible and the rest blank.
const Blog = lazy(() => import('./components/Blog'))
const BlogPost = lazy(() => import('./components/Blogpost'))
const Setup = lazy(() => import('./components/Setup'))
const FAQ = lazy(() => import('./components/FAQ'))
const About = lazy(() => import('./components/About'))
const Terms = lazy(() => import('./components/Terms'))
const Privacy = lazy(() => import('./components/Privacy'))

function SectionFallback() {
  return <div className="min-h-[200px]" aria-hidden="true" />
}

// NOTE (round 4): the navbar is sticky and occupies its own space in the
// normal flow, so sub-pages need no top padding to clear it. The old
// pt-16/pt-24 wrappers existed only because the navbar used to be `fixed`.
function PageLayout({ children }) {
  return (
    <div className="w-full min-h-screen bg-white text-[#0A2540] antialiased">
      <SeoHead />
      <Navbar />
      <Suspense fallback={<SectionFallback />}>
        {children}
      </Suspense>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

function App() {
  useEffect(() => initSpaPageViews(), [])

  const path = window.location.pathname.replace(/\/$/, '') || '/'

  if (path === '/blog') {
    return (
      <PageLayout>
        <div className="min-h-[70vh]">
          <Blog />
        </div>
      </PageLayout>
    )
  }

  if (path.startsWith('/blog/')) {
    return (
      <div className="w-full min-h-screen bg-white text-[#0A2540] antialiased">
        <Navbar />
        <Suspense fallback={<SectionFallback />}>
          <BlogPost />
        </Suspense>
        <Footer />
        <FloatingWhatsApp />
      </div>
    )
  }

  if (path === '/pricing') {
    return (
      <PageLayout>
        <div className="min-h-[70vh]">
          <Pricing />
        </div>
      </PageLayout>
    )
  }

  if (path === '/setup') {
    return (
      <PageLayout>
        <div className="min-h-[70vh]">
          <Setup />
        </div>
      </PageLayout>
    )
  }

  if (path === '/faq') {
    return (
      <PageLayout>
        <div className="min-h-[70vh]">
          <FAQ />
        </div>
      </PageLayout>
    )
  }

  if (path === '/contact') {
    return (
      <PageLayout>
        <div className="min-h-[70vh]">
          <Contact />
        </div>
      </PageLayout>
    )
  }

  if (path === '/about') {
    return (
      <PageLayout>
        <About />
      </PageLayout>
    )
  }

  if (path === '/terms' || path === '/refund' || path === '/refund-policy' || path === '/refunds-policy') {
    return (
      <PageLayout>
        <Terms />
      </PageLayout>
    )
  }

  if (path === '/privacy') {
    return (
      <PageLayout>
        <Privacy />
      </PageLayout>
    )
  }

  // Homepage — conversion order per the brief: hero, packages, benefits,
  // devices, content, setup, FAQ, contact. Setup and FAQ reuse the existing
  // route components (no new copy); they are lazy, so they need Suspense here.
  return (
    <div className="w-full min-h-screen bg-white text-[#0A2540] antialiased">
      <SeoHead />
      <Navbar />
      <Hero />
      <Pricing />
      <Features />
      <FireStick />
      <Trending />
      <Sliders />
      <Suspense fallback={<SectionFallback />}>
        <Setup />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <FAQ />
      </Suspense>
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default App
