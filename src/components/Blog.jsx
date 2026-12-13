import { ArrowRight, Clock, Play } from 'lucide-react'
import { blogPosts, formatBlogDate } from '../data/blogPosts'

function BlogCard({ post }) {
  return (
    <article className="group card card-hover overflow-hidden">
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
          <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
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
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-2 text-blue-600 text-sm font-bold group-hover:gap-3 transition-all"
        >
          READ MORE <ArrowRight size={14} />
        </a>
      </div>
    </article>
  )
}

export default function Blog() {
  return (
    <section id="blog" className="relative py-28 bg-white overflow-hidden">
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[180px]" />

      <div className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <div className="eyebrow mb-6">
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
      </div>
    </section>
  )
}
