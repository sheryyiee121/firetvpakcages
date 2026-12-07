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

// Comparison rows — derived from the plan feature lists above (no new claims).
const compareRows = [
  { label: 'Streaming quality', values: ['HD + 4K', '4K + 8K', '4K + 8K Ultra HD', '8K Ultra HD'] },
  { label: 'Live channels', values: ['28,000+', '28,000+', '28,000+', '28,000+'] },
  { label: 'Devices', values: ['2', '3', '5', 'Unlimited'] },
  { label: 'Sky Glass', values: [false, true, true, true] },
  { label: 'Mobile downloads', values: [false, true, true, true] },
  { label: 'VOD library', values: [false, false, false, true] },
  { label: 'Support', values: ['—', '—', 'Priority', 'VIP'] },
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
          <div className="eyebrow mb-6">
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
              className={`relative shape-card overflow-hidden transition-all duration-500 hover:-translate-y-3 ${plan.popular
                  ? 'bg-[#0B1220] border border-white/10 shadow-[0_24px_60px_-12px_rgba(11,18,32,0.45)]'
                  : 'card card-hover'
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

                <div className={`w-11 h-11 shape-tile mb-4 flex items-center justify-center ${plan.popular ? 'bg-white/10' : 'bg-slate-100'}`}>
                  <plan.icon size={20} className={plan.popular ? 'text-sky-400' : 'text-slate-500'} />
                </div>

                <h3 className={`${plan.popular ? 'text-white' : 'text-[#0A2540]'} font-bold text-lg mb-1`}>{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className={`text-4xl font-black ${plan.popular ? 'text-white' : 'text-[#0A2540]'}`}>
                    {plan.price}
                  </span>
                </div>
                <p className={`${plan.popular ? 'text-[#94A3B8]' : 'text-slate-500'} text-xs mb-5`}>{plan.period}</p>

                <div className="space-y-2.5 mb-5">
                  {plan.features.map((feature, j) => (
                    <div key={j} className="flex items-center gap-2.5">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${plan.popular ? 'bg-white/10' : 'bg-slate-100'}`}>
                        <Check size={9} className={plan.popular ? 'text-sky-400' : 'text-slate-500'} />
                      </div>
                      <span className={`${plan.popular ? 'text-[#CBD5E1]' : 'text-slate-700'} text-xs`}>{feature}</span>
                    </div>
                  ))}
                </div>

                {plan.note && (
                  <p className={`${plan.popular ? 'text-sky-300/70' : 'text-blue-600/60'} text-[10px] mb-4 leading-relaxed`}>{plan.note}</p>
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

        {/* Package comparison — Virgin Media-style, built from the same plan data */}
        <div className="mt-16">
          <h3 className="text-2xl sm:text-3xl font-black text-[#0A2540] text-center mb-2">Compare all packages</h3>
          <p className="text-slate-500 text-center mb-8">Every package includes 28,000+ live channels. Pick the one that fits how you watch.</p>
          <div className="overflow-x-auto card">
            <table className="w-full min-w-[720px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left font-bold text-[#0A2540] px-6 py-4">Package</th>
                  {plans.map((plan) => (
                    <th key={plan.name} className={`px-4 py-4 text-center ${plan.popular ? 'bg-blue-50/70' : ''}`}>
                      <span className="block font-black text-[#0A2540]">{plan.name}</span>
                      <span className="block text-blue-600 font-bold mt-0.5">{plan.price}</span>
                      {plan.badge && <span className="mt-1.5 inline-block bg-gradient-to-r from-blue-600 to-blue-500 text-white text-[9px] font-bold px-2 py-0.5 shape-chip">{plan.badge}</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row) => (
                  <tr key={row.label} className="border-b border-slate-100 last:border-b-0">
                    <td className="px-6 py-3.5 font-semibold text-slate-700">{row.label}</td>
                    {row.values.map((value, j) => (
                      <td key={j} className={`px-4 py-3.5 text-center ${plans[j].popular ? 'bg-blue-50/70' : ''}`}>
                        {value === true ? (
                          <span className="inline-flex w-5 h-5 rounded-full bg-blue-500/15 items-center justify-center"><Check size={11} className="text-blue-600" /></span>
                        ) : value === false ? (
                          <span className="text-slate-300">—</span>
                        ) : (
                          <span className="text-slate-700 font-medium">{value}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
