import { PiCompassDuotone, PiMapTrifoldDuotone, PiShieldCheckDuotone } from 'react-icons/pi'
import Navbar from './Navbar'

export default function AuthLayout({ children }) {
  return (
    <div className="workspace min-h-screen">
      <Navbar />
      <main className="mx-auto grid max-w-[1600px] lg:grid-cols-2 gap-8 px-5 md:px-10 pt-24 pb-8">
        <aside className="hidden lg:flex sticky top-24 self-start min-h-[32rem] h-[calc(100dvh-8rem)] overflow-hidden rounded-3xl bg-deepblue text-white items-end">
          <img src="/hero.jpg" alt="" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-[#101d26] via-[#101d26]/75 to-[#101d26]/30" />
          <div className="relative p-10 xl:p-14">
            <div className="flex items-center gap-2 text-white text-2xl font-playfair font-bold">
              <PiCompassDuotone size={32} /> SafarSathi
            </div>
            <p className="my-7 max-w-md font-playfair text-4xl xl:text-5xl leading-tight">
              Every journey begins with a single step. <em>Take yours safely.</em>
            </p>
            <ul className="space-y-3 text-base border-t border-white/30 pt-6">
              <li className="flex items-center gap-3"><PiShieldCheckDuotone size={23} /> Emergency alerts</li>
              <li className="flex items-center gap-3"><PiMapTrifoldDuotone size={23} /> AI itineraries for any budget</li>
              <li className="flex items-center gap-3"><PiCompassDuotone size={23} /> Verified local guides</li>
            </ul>
          </div>
        </aside>
        <section className="w-full max-w-md mx-auto self-center py-4 lg:py-8">
          {children}
        </section>
      </main>
    </div>
  )
}
