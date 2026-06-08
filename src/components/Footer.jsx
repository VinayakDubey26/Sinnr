import { Link } from 'react-router-dom'
const logo = '/logo/sinnr-logo.png'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <img src={logo} alt="SINNR" className="h-6 w-auto" />
            <p className="mt-4 max-w-xs font-mono text-[11px] leading-relaxed text-white/40">
              Underground fashion for the relentless. Drop 001 — limited release, no restock.
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
              Navigate
            </p>
            <ul className="mt-4 space-y-2">
              {[
                { to: '/', label: 'Home' },
                { to: '/shop', label: 'Shop' },
                { to: '/about', label: 'About' },
                { to: '/notify', label: 'Notify' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-mono text-xs text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
              Drop 001
            </p>
            <p className="mt-4 font-display text-3xl tracking-wider">COMING SOON</p>
            <Link
              to="/notify"
              className="mt-4 inline-block font-mono text-xs uppercase tracking-[0.2em] text-white/60 underline underline-offset-4 transition-colors hover:text-white"
            >
              Get notified
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
            &copy; {new Date().getFullYear()} SINNR. All rights reserved.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
            No restock. Limited release.
          </p>
        </div>
      </div>
    </footer>
  )
}
