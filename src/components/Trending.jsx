import { ArrowRight } from 'lucide-react'

const platforms = [
  {
    mark: 'Fire TV',
    title: 'Amazon Fire TV Stick',
    description: 'Check the exact device model and the player app requirements.',
  },
  {
    mark: 'Sky Glass',
    title: 'Sky Glass',
    description: 'Confirm app availability and compatibility for your television.',
  },
  {
    mark: 'TV',
    title: 'Compatible Smart TVs',
    description: 'Review the current plan details before choosing a device.',
  },
]

export default function Trending() {
  return (
    <section className="relative bg-white py-20">
      <div className="w-full max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-[#0A2540] mb-4">
            Check device and app compatibility
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            A Fire TV Stick is hardware; apps and subscriptions are separate. Available content,
            supported devices and streaming quality depend on the service, plan, app and location.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {platforms.map(({ mark, title, description }) => (
            <article key={title} className="card p-6 text-center">
              <div className="mx-auto mb-4 w-14 h-14 shape-tile bg-blue-500/10 flex items-center justify-center">
                <span className="text-sm font-bold text-blue-700" aria-hidden="true">{mark}</span>
              </div>
              <h3 className="text-lg font-bold text-[#0A2540] mb-2">{title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{description}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="/setup"
            className="inline-flex items-center gap-2 text-blue-700 font-semibold hover:underline"
          >
            Read the setup guide <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a
            href="/pricing"
            className="inline-flex items-center gap-2 text-blue-700 font-semibold hover:underline"
          >
            Compare package details <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
