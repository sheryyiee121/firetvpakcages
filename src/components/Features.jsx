import { Zap, Globe, Trophy, Tv2, Headphones, Star, EyeOff, Download } from 'lucide-react'

const features = [
  { icon: Zap, title: 'Instant Activation', desc: 'Get started within minutes. Works on Firestick, Sky Glass & all Smart TVs.' },
  { icon: Globe, title: '4K & 8K Streaming', desc: 'Crystal-clear 4K & 8K Ultra HD streaming on all devices.' },
  { icon: Trophy, title: 'Top Value', desc: 'Premium quality 4K/8K streaming at the most competitive prices.' },
  { icon: Tv2, title: '28,000+ Channels', desc: 'Live sports, movies, TV shows & international content.' },
  { icon: Headphones, title: 'UK-Based Support', desc: '24/7 dedicated customer support team based in the UK.' },
  { icon: Star, title: 'Sky Glass Ready', desc: 'Full support for Sky Glass, Firestick & Fire TV Stick 4K.' },
  { icon: EyeOff, title: 'Ad-Free Viewing', desc: 'Enjoy uninterrupted streaming with zero advertisements.' },
  { icon: Download, title: 'Offline Viewing', desc: 'Download your favourite content and watch it offline.' },
]

export default function Features() {
  return (
    <section className="relative py-28 bg-[#F6F8FB] overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[180px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-900/15 rounded-full blur-[150px]" />

      <div className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 shape-chip bg-blue-500/10 border border-blue-500/25 mb-6">
            <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">Firestick • Sky Glass • 4K • 8K</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#0A2540] mb-5">
            Key <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">Features</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Everything you need for the ultimate streaming experience
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              className="group relative bg-white shape-card p-7 border border-slate-200 shadow-sm hover:border-blue-400/40 hover:shadow-md transition-all duration-500 hover:-translate-y-2"
            >
              <div className="absolute inset-0 shape-card bg-gradient-to-br from-blue-500/[0.06] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="w-14 h-14 shape-tile bg-gradient-to-br from-blue-500/15 to-blue-900/10 flex items-center justify-center mb-5 group-hover:from-blue-500/25 group-hover:to-blue-800/15 transition-colors border border-blue-500/10 group-hover:border-blue-500/20">
                  <f.icon size={24} className="text-blue-600" />
                </div>
                <h3 className="text-[#0A2540] font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
