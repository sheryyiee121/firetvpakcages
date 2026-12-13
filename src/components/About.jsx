import SeoHead from './SeoHead'

export default function About() {
  return (
    <main className="relative bg-white pt-32 pb-24">
      <SeoHead />

      <article className="max-w-3xl mx-auto px-6 sm:px-8">
        <h1 className="text-3xl sm:text-4xl font-black text-[#0A2540] mb-3 leading-tight">About Quick TV Packages</h1>
        <p className="text-slate-500 text-sm mb-10">UK IPTV for Firestick, Sky Glass and Smart TVs</p>

        <div className="space-y-6 text-slate-700 text-base leading-relaxed">
          <p>
            Quick TV Packages supplies IPTV subscriptions for viewers in the United Kingdom. We help customers watch live TV, sports, films and on-demand titles on devices they already own — including Amazon Fire Stick, Fire TV Stick 4K, Sky Glass and other Smart TVs.
          </p>
          <p>
            Plans, prices and device limits are listed on our{' '}
            <a href="/pricing" className="text-blue-600 hover:underline">pricing page</a>
            . Setup steps are on our{' '}
            <a href="/setup" className="text-blue-600 hover:underline">setup guide</a>
            . Support and orders are handled through WhatsApp and email — not through an automated checkout.
          </p>
          <p>
            We are based around serving UK customers. For help, use the{' '}
            <a href="/contact" className="text-blue-600 hover:underline">contact form</a>
            , WhatsApp or phone on{' '}
            <a href="tel:+447307389955" className="text-blue-600 hover:underline">+44 7307389955</a>
            , or email{' '}
            <a href="mailto:lumonstudios2026@gmail.com" className="text-blue-600 hover:underline">lumonstudios2026@gmail.com</a>
            .
          </p>
          <p>
            Refunds, if the service does not work, are described in our{' '}
            <a href="/terms#refund" className="text-blue-600 hover:underline">terms and refund policy</a>
            . How we handle personal data is in our{' '}
            <a href="/privacy" className="text-blue-600 hover:underline">privacy policy</a>
            .
          </p>
          <h2 className="text-2xl font-bold text-[#0A2540] pt-4">What we offer</h2>
          <p>
            Our IPTV plans are designed for UK households that want live TV, sports, films, series and on-demand entertainment on compatible Amazon Fire TV devices, Sky Glass televisions and Smart TVs. Package options are available for single-device use and larger households with multiple simultaneous screens.
          </p>
          <h2 className="text-2xl font-bold text-[#0A2540] pt-4">How Quick TV Packages works</h2>
          <p>
            Choose a plan on our{' '}
            <a href="/pricing" className="text-blue-600 hover:underline">Firestick and Sky Glass IPTV pricing page</a>
            , then contact us through WhatsApp or email. We confirm the plan and payment, provide subscription details, and help with installation on compatible devices. Our{' '}
            <a href="/setup" className="text-blue-600 hover:underline">step-by-step setup guide</a>
            {' '}covers the basic Fire TV Stick process, while our support team can help with account activation and app configuration.
          </p>
          <h2 className="text-2xl font-bold text-[#0A2540] pt-4">UK support and honest terms</h2>
          <p>
            We provide support by phone, WhatsApp and email. Before purchasing, customers should review the plan&apos;s device limit, internet requirements and available features. The full 15-day refund process is explained in the{' '}
            <a href="/terms#refund" className="text-blue-600 hover:underline">refund section of our terms</a>
            . We handle contact information according to our{' '}
            <a href="/privacy" className="text-blue-600 hover:underline">privacy policy</a>
            .
          </p>
        </div>
      </article>
    </main>
  )
}
