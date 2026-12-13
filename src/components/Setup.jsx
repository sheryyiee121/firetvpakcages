import { Monitor, Download, Key, PlayCircle } from 'lucide-react'

export default function Setup() {
    const steps = [
        {
            title: "1. Prepare your device",
            desc: "Go to Settings > My Fire TV > Developer Options. Turn ON 'Apps from Unknown Sources'.",
            icon: Monitor
        },
        {
            title: "2. Download App",
            desc: "Search for 'Downloader' in the Amazon App Store. Install and open it.",
            icon: Download
        },
        {
            title: "3. Enter Code",
            desc: "In Downloader, enter our premium app code or URL to install the IPTV player.",
            icon: Key
        },
        {
            title: "4. Login & Stream",
            desc: "Open the app, enter the Username and Password we provided via WhatsApp, and enjoy 4K streaming!",
            icon: PlayCircle
        }
    ]

    return (
        <section id="setup" className="relative py-28 bg-[#F6F8FB] overflow-hidden min-h-[70vh]">
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-blue-600/15 rounded-full blur-[120px]" />

            <div className="relative w-full max-w-4xl mx-auto px-6 sm:px-8">
                <div className="text-center mb-16">
                    <div className="eyebrow mb-6">
                        <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">Installation</span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-black text-[#0A2540] mb-5">
                        Quick <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">Setup Guide</span>
                    </h2>
                    <p className="text-slate-500 text-lg">Follow these 4 simple steps to install our premium packages on your Firestick.</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                    {steps.map((step, i) => (
                        <div key={i} className="card card-hover p-8 relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-blue-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="w-12 h-12 shape-tile bg-blue-500/10 flex items-center justify-center mb-6">
                                <step.icon size={24} className="text-blue-600" />
                            </div>
                            <h3 className="text-xl font-bold text-[#0A2540] mb-3">{step.title}</h3>
                            <p className="text-slate-600 leading-relaxed">{step.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 max-w-3xl mx-auto space-y-6 text-slate-700 text-base leading-relaxed">
                    <h2 className="text-2xl font-bold text-[#0A2540]">Fire Stick IPTV setup for UK customers</h2>
                    <p>
                        Amazon Fire TV Stick and Fire TV Stick 4K users should first connect the device to a stable 5 GHz Wi-Fi network or Ethernet adapter. A broadband speed of at least 25 Mbps is recommended for reliable 4K streaming, while 8K playback may require faster local internet speeds.
                    </p>
                    <h3 className="text-xl font-bold text-[#0A2540]">Logging in with Xtream or M3U details</h3>
                    <p>
                        After ordering, we send the login method approved for your IPTV player. Enter the server address, username and password exactly as shown, or add the supplied M3U playlist URL. Restart the app once after the first login so the channel list and electronic programme guide can finish loading.
                    </p>
                    <h3 className="text-xl font-bold text-[#0A2540]">Buffering, 4K and Sky Glass</h3>
                    <p>
                        If a stream buffers, use Wi-Fi signal testing, restart the router and Fire Stick, and close unused apps. Sky Glass and Smart TV customers can use the same approved player and account details, subject to the device limit on the selected plan. Review our{' '}
                        <a href="/pricing" className="text-blue-600 hover:underline">IPTV package options</a>
                        {' '}or contact support if you need help choosing a plan for multiple devices.
                    </p>
                </div>
            </div>
        </section>
    )
}
