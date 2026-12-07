import { useState } from 'react'
import { HelpCircle, ChevronDown } from 'lucide-react'
import { faqs } from '../data/faqs'

export default function FAQ() {
    const [open, setOpen] = useState(0)

    return (
        <section id="faq" className="relative py-28 bg-white min-h-[70vh] overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-blue-600/15 rounded-full blur-[150px]" />

            <div className="relative w-full max-w-3xl mx-auto px-6 sm:px-8">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 shape-chip bg-blue-500/10 border border-blue-500/25 mb-6">
                        <HelpCircle size={14} className="text-blue-600" />
                        <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">Support</span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-black text-[#0A2540] mb-5">
                        Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">Questions</span>
                    </h2>
                    <p className="text-slate-600 text-lg">Everything you need to know about our Firestick and IPTV packages in the UK.</p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <div
                            key={i}
                            className={`shape-card border transition-all duration-300 overflow-hidden ${open === i ? 'bg-blue-50 border-blue-400/40 shadow-[0_4px_30px_rgba(37,99,235,0.08)]' : 'bg-white border-slate-200 hover:border-slate-300'
                                }`}
                        >
                            <button
                                onClick={() => setOpen(open === i ? -1 : i)}
                                className="w-full px-6 py-5 flex items-center justify-between text-left"
                            >
                                <span className="text-[#0A2540] font-bold text-lg pr-4">{faq.q}</span>
                                <div className={`w-8 h-8 shape-tile flex items-center justify-center flex-shrink-0 transition-all duration-300 ${open === i ? 'bg-blue-500/20 text-blue-600 rotate-180' : 'bg-slate-100 text-slate-500'
                                    }`}>
                                    <ChevronDown size={18} />
                                </div>
                            </button>

                            <div
                                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${open === i ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 pb-0 opacity-0'
                                    }`}
                            >
                                <div className="w-full h-px bg-slate-200 mb-5" />
                                <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
                                    {faq.a}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
