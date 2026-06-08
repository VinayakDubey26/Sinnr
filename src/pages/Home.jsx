import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState } from 'react'
import Marquee from '../components/Marquee'
import NotifyForm from '../components/NotifyForm'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

/* ─── Shared easing ─── */
const smooth = [0.22, 1, 0.36, 1]
/* ─── Static Background (to prevent lag) ─── */
function HeroVisual() {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {/* Radial ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.03)_0%,_transparent_70%)]" />
      {/* Bottom fade to black */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" />
    </div>
  )
}

/* ─── Hero glitch title component ─── */
function HeroTitle() {
  const [glitchClass, setGlitchClass] = useState('')

  return (
    <motion.h1
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45, duration: 0.75, ease: smooth }}
      onAnimationComplete={() => {
        setGlitchClass('glitch-on-load')
        setTimeout(() => setGlitchClass(''), 500)
      }}
      className={`hero-title font-display mt-4 text-[clamp(4rem,18vw,12rem)] leading-[0.85] tracking-wider ${glitchClass}`}
      data-text="DROP 001"
      style={{ willChange: 'transform, opacity' }}
    >
      DROP 001
    </motion.h1>
  )
}

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-[calc(100vh-65px)] flex-col items-center justify-center overflow-hidden px-6">
        <HeroVisual />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          {/* 1 ─ Logo fades in first */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.8, ease: smooth }}
            className="mb-6"
            style={{ willChange: 'transform, opacity' }}
          >
            <img
              src="/logo/sinnr-logo.png"
              alt="SINNR"
              className="mx-auto h-14 w-auto md:h-20"
            />
          </motion.div>

          {/* 2 ─ DROP 001 with CSS glitch */}
          <HeroTitle />

          {/* 3 ─ COMING SOON fades in after title */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.6, ease: 'easeOut' }}
            className="mt-6 font-mono text-sm uppercase tracking-[0.5em] text-white/60 md:text-base"
            style={{ willChange: 'transform, opacity' }}
          >
            Coming Soon
          </motion.p>

          {/* 4 ─ Buttons fade in last */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.9, duration: 0.6, ease: smooth }}
            className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
            style={{ willChange: 'transform, opacity' }}
          >
            <Link
              to="/shop"
              className="w-full border border-white bg-white px-10 py-4 font-mono text-xs uppercase tracking-[0.2em] text-black transition-all hover:bg-transparent hover:text-white sm:w-auto"
            >
              View Drop
            </Link>
            <Link
              to="/notify"
              className="w-full border border-white/30 px-10 py-4 font-mono text-xs uppercase tracking-[0.2em] text-white transition-all hover:border-white sm:w-auto"
            >
              Notify Me
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.3 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/30">
              Scroll
            </span>
            <motion.div
              className="h-8 w-px bg-white/30"
              animate={{ scaleY: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ willChange: 'transform' }}
            />
          </div>
        </motion.div>
      </section>

      <Marquee />

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
              Drop 001
            </p>
            <h2 className="font-display mt-2 text-4xl tracking-wider md:text-5xl">
              THE COLLECTION
            </h2>
          </div>
          <Link
            to="/shop"
            className="font-mono text-xs uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
          >
            View All &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>

      <section id="notify" className="border-t border-white/10 bg-[#0d0d0d]">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
                Launch Alert
              </p>
              <h2 className="font-display mt-4 text-4xl tracking-wider md:text-5xl">
                BE FIRST IN LINE
              </h2>
              <p className="mt-6 max-w-md font-mono text-xs leading-relaxed text-white/50">
                Drop 001 is a limited release. No restock. No second chances. Register
                your email to get notified the moment the collection goes live.
              </p>
            </div>
            <NotifyForm id="home-notify" />
          </div>
        </div>
      </section>
    </>
  )
}
