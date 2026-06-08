import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Cart() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20 md:py-32">
      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
        Cart
      </p>
      <h1 className="font-display mt-2 text-5xl tracking-wider">YOUR CART</h1>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mt-16 border border-white/10"
      >
        <div className="border-b border-white/10 px-6 py-4">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            <span>Item</span>
            <span>Qty</span>
            <span>Total</span>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center px-6 py-24 text-center">
          <div className="mb-6 h-16 w-16 border border-white/10" aria-hidden="true">
            <div className="flex h-full items-center justify-center">
              <span className="font-mono text-lg text-white/20">0</span>
            </div>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">
            Cart opens when Drop 001 launches
          </p>
          <p className="mt-3 max-w-sm font-mono text-[11px] leading-relaxed text-white/30">
            Checkout, payments, and order management will activate at launch.
            For now, register to be notified.
          </p>
        </div>

        <div className="border-t border-white/10 px-6 py-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
              Subtotal
            </span>
            <span className="font-mono text-xs text-white/30">—</span>
          </div>
          <button
            type="button"
            disabled
            className="mt-6 w-full cursor-not-allowed border border-white/10 py-4 font-mono text-xs uppercase tracking-[0.2em] text-white/20"
            aria-disabled="true"
          >
            Checkout — Coming Soon
          </button>
        </div>
      </motion.div>

      <div className="mt-12 text-center">
        <Link
          to="/notify"
          className="inline-block border border-white bg-white px-10 py-4 font-mono text-xs uppercase tracking-[0.2em] text-black transition-all hover:bg-transparent hover:text-white"
        >
          Notify Me
        </Link>
        <p className="mt-6">
          <Link
            to="/shop"
            className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-white"
          >
            Continue browsing &rarr;
          </Link>
        </p>
      </div>
    </section>
  )
}
