import { ArrowLeft, ArrowRight, Clock } from 'lucide-react'
import SeoHead from './SeoHead'
import { blogPosts, formatBlogDate, getBlogPost } from '../data/blogPosts'

export default function BlogPost() {
    const slug = window.location.pathname.split('/').filter(Boolean).pop()
    const post = getBlogPost(slug)

    if (!post) {
        return (
            <main className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center">
                <h1 className="text-3xl font-black text-[#0A2540] mb-3">Article not found</h1>
                <a href="/blog" className="text-blue-600 font-semibold hover:underline">Browse all IPTV guides</a>
            </main>
        )
    }

    const more = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3)
    const heroImg = post.img.replace('w=600', 'w=1200')

    return (
        <main className="relative bg-white pt-32 pb-24">
            <SeoHead
                title={post.seoTitle ?? post.title}
                description={post.desc}
                path={`/blog/${post.slug}`}
            />

            <article className="max-w-4xl mx-auto px-6 sm:px-8">
                <a
                    href="/blog"
                    className="inline-flex items-center gap-2 text-blue-600 text-sm font-semibold mb-8 hover:gap-3 transition-all"
                >
                    <ArrowLeft size={14} /> All IPTV guides
                </a>

                <div className="relative aspect-[21/9] sm:aspect-[3/1] overflow-hidden shape-card mb-8">
                    <img
                        src={heroImg}
                        alt={post.title}
                        className="w-full h-full object-cover"
                        width={1200}
                        height={400}
                        fetchPriority="high"
                        decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540] via-black/40 to-transparent" />
                    <span className="absolute top-5 left-5 bg-blue-600 text-white text-xs font-bold px-3 py-1.5 shape-chip">
                        {post.tag}
                    </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-slate-500 text-sm mb-4">
                    <Clock size={14} />
                    <span>{post.time}</span>
                    <span>•</span>
                    <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                </div>

                <h1 className="text-3xl sm:text-4xl font-black text-[#0A2540] mb-4 leading-tight">{post.title}</h1>
                <p className="text-slate-600 text-base sm:text-lg mb-8 leading-relaxed">{post.desc}</p>

                <div className="space-y-5 pt-8 border-t border-slate-200">
                    {post.content.map((paragraph, i) => (
                        <p key={i} className="text-slate-700 text-base leading-relaxed">
                            {paragraph}
                        </p>
                    ))}
                </div>

                <div className="mt-10 p-5 sm:p-6 shape-card bg-gradient-to-r from-blue-500/10 to-blue-500/5 border border-blue-500/25">
                    <p className="text-[#0A2540] font-bold mb-1">Ready to start streaming?</p>
                    <p className="text-slate-600 text-sm mb-4">
                        IPTV packages from £49 Standard, £69 Premium, £89 Ultimate — Fire Stick, Sky Glass & Smart TV compatible.
                    </p>
                    <a
                        href="/pricing"
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-500 text-white font-bold text-sm px-6 py-3 shape-btn hover:drop-shadow-[0_8px_24px_rgba(59,130,246,0.4)] transition-all"
                    >
                        View IPTV Packages <ArrowRight size={14} />
                    </a>
                    <a href="/setup" className="ml-5 text-blue-700 text-sm font-semibold hover:underline">
                        Read the Fire Stick setup guide
                    </a>
                </div>
            </article>

            {more.length > 0 && (
                <aside className="max-w-4xl mx-auto px-6 sm:px-8 mt-16">
                    <h2 className="text-xl font-black text-[#0A2540] mb-5">More IPTV guides</h2>
                    <ul className="space-y-3">
                        {more.map((p) => (
                            <li key={p.slug}>
                                <a href={`/blog/${p.slug}`} className="text-blue-600 hover:text-blue-700 font-semibold">
                                    {p.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </aside>
            )}
        </main>
    )
}