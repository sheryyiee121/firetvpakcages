import { useEffect, useState } from 'react'
import { ArrowRight, Clock, Play, Tag } from 'lucide-react'
import { blogPosts } from '../data/blogPosts'

function getSlugFromHash() {
  const hash = window.location.hash.replace(/^#/, '')
  if (hash.startsWith('blog-')) return hash.slice(5)
  return null
}

function BlogCard({ post }) {
  return (
    <article className="group bg-white shape-card overflow-hidden border border-slate-200 hover:border-blue-500/20 transition-all duration-500 hover:-translate-y-2">
      <div className="relative overflow-hidden aspect-[16/10]">
        <img
          src={post.img}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
          decoding="async"
          width={640}
          height={400}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540] via-black/20 to-transparent" />
        <span className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-bold px-2.5 py-1 shape-chip">
          {post.tag}
        </span>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-14 h-14 shape-tile bg-blue-600/90 flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.5)]">
            <Play size={20} className="text-white ml-0.5 fill-white" />
          </div>
        </div>
      </div>
      <div className="p-7">
        <div className="flex items-center gap-2 mb-3 text-slate-600 text-xs">
          <Clock size={12} />
          <span>{post.time}</span>
          <span>•</span>
          <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</time>
        </div>
        <h3 className="text-[#0A2540] font-bold text-lg mb-3 group-hover:text-blue-600 transition-colors leading-snug">
          {post.title}
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed mb-4">{post.desc}</p>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {post.keywords.slice(0, 3).map((kw) => (
            <span key={kw} className="text-[10px] text-blue-700 bg-blue-500/10 px-2 py-0.5 shape-chip">{kw}</span>
          ))}
        </div>
        <a
          href={`#blog-${post.slug}`}
          className="inline-flex items-center gap-2 text-blue-600 text-sm font-bold group-hover:gap-3 transition-all"
        >
          READ MORE <ArrowRight size={14} />
        </a>
      </div>
    </article>
  )
}

function FullBlogArticle({ post, highlighted }) {
  return (
    <article
      id={`blog-${post.slug}`}
      className={`blog-article-deferred scroll-mt-28 shape-card border overflow-hidden transition-all duration-500 ${
        highlighted ? 'border-blue-500/40 shadow-[0_0_40px_rgba(37,99,235,0.12)]' : 'border-slate-200'
      } bg-white`}
      itemScope
      itemType="https://schema.org/BlogPosting"
    >
      <div className="relative aspect-[21/9] sm:aspect-[3/1] overflow-hidden">
        <img src={post.img} alt={post.title} className="w-full h-full object-cover" itemProp="image" loading="lazy" decoding="async" width={800} height={380} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540] via-black/50 to-transparent" />
        <span className="absolute top-5 left-5 bg-blue-600 text-white text-xs font-bold px-3 py-1.5 shape-chip">{post.tag}</span>
      </div>

      <div className="p-8 sm:p-10">
        <div className="flex flex-wrap items-center gap-3 text-slate-500 text-sm mb-4">
          <Clock size={14} />
          <span>{post.time}</span>
          <span>•</span>
          <time dateTime={post.date} itemProp="datePublished">
            {new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </time>
        </div>

        <h3 className="text-2xl sm:text-3xl font-black text-[#0A2540] mb-4 leading-tight" itemProp="headline">
          {post.title}
        </h3>

        <p className="text-slate-600 text-base sm:text-lg mb-6 leading-relaxed" itemProp="description">{post.desc}</p>

        <div className="flex flex-wrap gap-2 mb-8 pb-8 border-b border-slate-200">
          <Tag size={14} className="text-blue-600 mt-0.5 shrink-0" />
          {post.keywords.map((kw) => (
            <span key={kw} className="text-xs text-blue-700 bg-blue-500/10 border border-blue-500/25 px-3 py-1 shape-chip">{kw}</span>
          ))}
        </div>

        <div className="space-y-5" itemProp="articleBody">
          {post.content.map((paragraph, i) => (
            <p key={i} className="text-slate-700 text-base leading-relaxed">{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 p-5 sm:p-6 shape-card bg-gradient-to-r from-blue-500/10 to-blue-500/5 border border-blue-500/25">
          <p className="text-[#0A2540] font-bold mb-1">Ready to start streaming?</p>
          <p className="text-slate-600 text-sm mb-4">
            IPTV packages from £49 Standard, £69 Premium, £89 Ultimate — Fire Stick, Sky Glass & Smart TV compatible.
          </p>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-500 text-white font-bold text-sm px-6 py-3 shape-btn hover:drop-shadow-[0_8px_24px_rgba(59,130,246,0.4)] transition-all"
          >
            View IPTV Packages <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </article>
  )
}

export default function Blog() {
  const [activeSlug, setActiveSlug] = useState(getSlugFromHash)

  useEffect(() => {
    const sync = () => {
      const slug = getSlugFromHash()
      setActiveSlug(slug)
      if (slug) {
        setTimeout(() => {
          document.getElementById(`blog-${slug}`)?.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      }
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  return (
    <section id="blog" className="relative py-28 bg-white overflow-hidden">
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[180px]" />

      <div className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 shape-chip bg-blue-500/10 border border-blue-500/25 mb-6">
            <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">IPTV UK Blog & Guides</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#0A2540] mb-5">
            IPTV Packages{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">UK Guides</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Expert guides on IPTV packages UK, FIFA World Cup 2026 streaming, Amazon Fire Stick setup, Sky Glass, Sky Sports IPTV, and premium subscriptions for UK viewers.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        <div className="mb-12">
          <h3 className="text-2xl sm:text-3xl font-black text-[#0A2540] mb-2">All Articles</h3>
          <p className="text-slate-500">Full IPTV guides for UK Fire Stick, Sky Glass, and Smart TV streaming.</p>
        </div>

        <div className="space-y-12 max-w-4xl mx-auto">
          {blogPosts.map((post) => (
            <FullBlogArticle
              key={post.slug}
              post={post}
              highlighted={activeSlug === post.slug}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
