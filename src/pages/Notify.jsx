import NotifyForm from '../components/NotifyForm'
import Marquee from '../components/Marquee'

export default function Notify() {
  return (
    <>
      <section className="mx-auto max-w-3xl px-6 py-20 md:py-32">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
          Drop Launch
        </p>
        <h1 className="font-display mt-2 text-5xl tracking-wider md:text-6xl">
          NOTIFY ME
        </h1>
        <p className="mt-6 font-mono text-xs leading-relaxed text-white/50">
          Drop 001 is a limited release with no restock. Enter your email to receive
          a notification the moment the collection goes live. No spam. No resale bots.
          Just the drop.
        </p>

        <div className="mt-12 border border-white/10 bg-white/[0.02] p-8 md:p-12">
          <NotifyForm id="notify-page" />
        </div>

        <div className="mt-12 grid gap-6 border-t border-white/10 pt-12 sm:grid-cols-3">
          {[
            { label: 'Drop', value: '001' },
            { label: 'Restock', value: 'Never' },
            { label: 'Status', value: 'Soon' },
          ].map((item) => (
            <div key={item.label} className="text-center sm:text-left">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                {item.label}
              </p>
              <p className="font-display mt-1 text-2xl tracking-wider">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      <Marquee />
    </>
  )
}
