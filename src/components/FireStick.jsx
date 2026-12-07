import { ShoppingCart, Play, Wifi, Monitor, Zap, Headphones } from 'lucide-react'
import heroBg from '../assets/hero-bg.jpg'
import heroTv from '../assets/hero-tv.jpg'

export default function FireStick() {
  return (
    <section className="relative py-28 overflow-hidden bg-[#0E0719]">
      {/* Cinematic background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          loading="lazy"
          decoding="async"
          width={800}
          height={533}
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#120A24] via-transparent to-[#120A24]" />
      </div>

      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-fuchsia-600/10 rounded-full blur-[180px] -translate-y-1/2" />

      <div className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-6">
          <span className="inline-block text-fuchsia-300 text-xs font-bold tracking-[0.25em] uppercase mb-4">
            Firestick • Sky Glass • 4K • 8K Packages in UK
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - TV with streaming content */}
          <div className="relative">
            <div className="absolute -inset-12 bg-fuchsia-600/10 rounded-full blur-[80px]" />
            <div className="relative">
              {/* TV Frame */}
              <div className="relative bg-gradient-to-b from-[#241640] to-[#150B29] rounded-3xl p-3 shadow-[0_20px_60px_rgba(0,0,0,0.8)] border border-white/5">
                <div className="relative rounded-2xl overflow-hidden aspect-video">
                  <img
                    src={heroTv}
                    alt="IPTV streaming preview"
                    loading="lazy"
                    decoding="async"
                    width={600}
                    height={400}
                    alt="Smart TV streaming"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  {/* Netflix-style UI overlay */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="bg-rose-600 text-white text-[10px] font-bold px-2 py-1 rounded">LIVE</span>
                    <span className="bg-black/50 backdrop-blur text-white text-[10px] font-medium px-2 py-1 rounded">4K</span>
                    <span className="bg-black/50 backdrop-blur text-white text-[10px] font-medium px-2 py-1 rounded">8K</span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="w-full bg-white/20 rounded-full h-1 mb-3">
                      <div className="bg-fuchsia-600 h-1 rounded-full w-[65%]" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-fuchsia-600 flex items-center justify-center cursor-pointer hover:bg-fuchsia-600 transition-colors">
                          <Play size={16} className="text-white ml-0.5 fill-white" />
                        </div>
                        <div>
                          <div className="text-white text-sm font-bold">Sky Sports Premier League</div>
                          <div className="text-white/50 text-xs">Live • 28,000+ Channels</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* TV stand */}
                <div className="flex justify-center mt-3">
                  <div className="w-32 h-1.5 rounded-full bg-gradient-to-r from-transparent via-fuchsia-500/40 to-transparent" />
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-violet-600 to-fuchsia-700 text-white text-xs font-black px-4 py-2 rounded-2xl shadow-[0_4px_20px_rgba(192,38,211,0.4)]">
                4K / 8K UHD
              </div>
              <div className="absolute -bottom-3 -left-3 bg-[#0E0719] border border-fuchsia-400/25 text-fuchsia-300 text-xs font-bold px-4 py-2 rounded-2xl shadow-lg backdrop-blur">
                Firestick • Sky Glass
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] mb-3">
              Firestick &{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-pink-500">Sky Glass</span>
            </h2>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] mb-8">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-600">4K & 8K</span>
            </h2>

            <p className="text-[#C9BFE6] text-lg leading-relaxed mb-8 max-w-md">
              Convert Any TV Into a Smart Entertainment Hub. Works perfectly with Amazon Firestick, Fire TV Stick 4K, Sky Glass & all Smart TVs — enjoy stunning 4K & 8K quality.
            </p>

            <a
              href="#pricing"
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 text-white font-bold px-8 py-4 rounded-2xl ring-1 ring-fuchsia-400/40 hover:from-fuchsia-400 hover:via-pink-300 hover:to-pink-300 hover:shadow-[0_8px_40px_rgba(217,70,239,0.45)] transition-all duration-300 mb-10"
            >
              <ShoppingCart size={18} />
              Buy Now
            </a>

            {/* Mini features */}
            <div className="grid grid-cols-4 gap-3">
              {[
                { icon: Monitor, value: '4K/8K', label: 'Ultra HD' },
                { icon: Wifi, value: '28,000+', label: 'Channels' },
                { icon: Headphones, value: '24/7', label: 'Support' },
                { icon: Zap, value: '99.9%', label: 'Uptime' },
              ].map((stat, i) => (
                <div key={i} className="text-center p-5 bg-white/[0.02] rounded-3xl border border-white/5 hover:border-fuchsia-400/20 transition-colors">
                  <stat.icon size={20} className="text-fuchsia-300 mx-auto mb-3" />
                  <div className="text-2xl sm:text-3xl font-black text-white">{stat.value}</div>
                  <div className="text-[11px] text-[#A79BC9] mt-1 uppercase tracking-wider font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
