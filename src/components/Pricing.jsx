import { Check, Crown, Sparkles, Gem, Star } from 'lucide-react'
import { getWhatsAppSendUrl } from '../lib/whatsapp'
import { trackWhatsAppClick } from '../lib/analytics'
import heroBg from '../assets/hero-bg.jpg'

function planSubscribeMessage(plan) {
  return `Hi! I'd like to subscribe to the *${plan.name}* plan (${plan.price} — ${plan.period}). Please send me details and next steps.`
}

const plans = [
  {
    name: 'Basic',
    price: '£19',
    period: '1 Month Subscription',
    features: ['HD + 4K Streaming', '28,000+ Channels', '2 Devices', 'Firestick Compatible'],
    cta: 'Subscribe Now',
    badge: null,
    popular: false,
    icon: Crown,
  },
  {
    name: 'Standard',
    price: '£49',
    period: '6 Months Subscription',
    features: ['4K + 8K Streaming', '28,000+ Channels', '3 Devices', 'Firestick + Sky Glass', 'Mobile Downloads'],
    cta: 'Subscribe Now',
    badge: 'Most Popular',
    popular: true,
    icon: Sparkles,
  },
  {
    name: 'Premium',
    price: '£69',
    period: '1 Year Subscription',
    features: ['4K + 8K Ultra HD', '28,000+ Channels', '5 Devices', 'Firestick + Sky Glass', 'Mobile Downloads', 'Priority Support'],
    cta: 'Subscribe Now',
    badge: 'Best Value',
    popular: false,
    icon: Gem,
    note: '* Buy 1 year subscription — 2 months FREE',
  },
  {
    name: 'Ultimate',
    price: '£89',
    period: '1 Year Subscription',
    features: ['8K Ultra HD Streaming', '28,000+ Channels', 'Unlimited Devices', 'Firestick + Sky Glass + All TVs', 'VOD Library', 'VIP Support'],
    cta: 'Go Ultimate',
    badge: '8K Premium',
    popular: false,
    icon: Star,
    note: '* Best for Sky Glass & 8K TV owners',
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-28 bg-white overflow-hidden">
      {/* Background */}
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
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-blue-900/20 rounded-full blur-[180px]" />
      <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] bg-blue-900/20 rounded-full blur-[150px]" />

      <div className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 shape-chip bg-blue-500/10 border border-blue-500/25 mb-6">
            <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">Firestick • Sky Glass • 4K • 8K</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#0A2540] mb-5">
            Best Prices for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">
              4K & 8K Streaming
            </span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Premium IPTV packages for Amazon Firestick, Sky Glass, Fire TV Stick & all Smart TVs — 28,000+ channels in stunning 4K & 8K quality
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative shape-card border transition-all duration-500 hover:-translate-y-3 overflow-hidden ${plan.popular
                  ? 'bg-gradient-to-b from-blue-700/15 via-blue-900/15 to-transparent border-blue-500/30 shadow-[0_0_60px_rgba(37,99,235,0.1)]'
                  : 'bg-white border-slate-200 shadow-sm hover:border-blue-400/40'
                }`}
            >
              {plan.popular && <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-blue-600/15 rounded-full blur-[60px]" />}

              {plan.badge && (
                <div className="absolute -top-px left-0 right-0 h-1 bg-gradient-to-r from-blue-700 via-blue-500 to-blue-500" />
              )}

              <div className="relative p-6">
                {plan.badge && (
                  <span className="inline-block bg-gradient-to-r from-blue-600 to-blue-500 text-white text-[9px] font-bold px-2.5 py-1 shape-chip mb-3">{plan.badge}</span>
                )}

                <div className={`w-11 h-11 shape-tile mb-4 flex items-center justify-center ${plan.popular ? 'bg-blue-500/15' : 'bg-slate-100'}`}>
                  <plan.icon size={20} className={plan.popular ? 'text-blue-600' : 'text-slate-500'} />
                </div>

                <h3 className="text-[#0A2540] font-bold text-lg mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className={`text-4xl font-black ${plan.popular ? 'text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500' : 'text-[#0A2540]'}`}>
                    {plan.price}
                  </span>
                </div>
                <p className="text-slate-500 text-xs mb-5">{plan.period}</p>

                <div className="space-y-2.5 mb-5">
                  {plan.features.map((feature, j) => (
                    <div key={j} className="flex items-center gap-2.5">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${plan.popular ? 'bg-blue-500/15' : 'bg-slate-100'}`}>
                        <Check size={9} className={plan.popular ? 'text-blue-600' : 'text-slate-500'} />
                      </div>
                      <span className="text-slate-700 text-xs">{feature}</span>
                    </div>
                  ))}
                </div>

                {plan.note && (
                  <p className="text-blue-600/60 text-[10px] mb-4 leading-relaxed">{plan.note}</p>
                )}

                <a
                  href={getWhatsAppSendUrl(planSubscribeMessage(plan))}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick({
                      linkUrl: getWhatsAppSendUrl(planSubscribeMessage(plan)),
                      buttonLocation: `pricing_${plan.name.toLowerCase()}`,
                    })
                  }
                  className={`block text-center font-bold text-sm py-3.5 shape-btn transition-all duration-300 ${plan.popular
                      ? 'bg-gradient-to-r from-blue-600 via-blue-500 to-blue-500 text-white hover:from-blue-500 hover:via-sky-300 hover:to-sky-300 hover:drop-shadow-[0_8px_24px_rgba(59,130,246,0.4)]'
                      : 'border border-slate-300 text-[#0A2540] hover:bg-blue-50 hover:border-blue-400/40 hover:drop-shadow-[0_4px_16px_rgba(59,130,246,0.15)]'
                    }`}
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Device compatibility note */}
        <div className="mt-12 text-center">
          <p className="text-slate-500 text-sm">
            Works on: <span className="text-[#0A2540]">Amazon Firestick</span> • <span className="text-[#0A2540]">Fire TV Stick 4K</span> • <span className="text-[#0A2540]">Sky Glass</span> • <span className="text-[#0A2540]">Smart TVs</span> • <span className="text-[#0A2540]">Android</span> • <span className="text-[#0A2540]">iOS</span> • <span className="text-[#0A2540]">Windows</span>
          </p>
        </div>
      </div>
    </section>
  )
}
