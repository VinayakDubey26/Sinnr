import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState } from 'react'
import Marquee from '../components/Marquee'
import NotifyForm from '../components/NotifyForm'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import heroBg from '../assets/bg.PNG'
import logo from '../assets/logo.svg'
import mobileHero from '../assets/mobile.png'
import img5251 from '../assets/IMG_5251.JPG'
import img5308 from '../assets/IMG_5308.JPG'
import partyImg from '../assets/party.JPG'
import tankTopEditorial from '../assets/tank-top2.PNG'

/* ─── Shared easing ─── */
const smooth = [0.22, 1, 0.36, 1]
/* ─── Hero Background — layered campaign image treatment ─── */
function HeroVisual() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <img
        src={mobileHero}
        alt=""
        className="absolute left-0 bottom-0 w-full h-auto object-contain object-bottom md:hidden"
        style={{ opacity: 1 }}
        draggable={false}
      />

      <div className="hidden md:block absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-[42%] w-[170vw] max-w-none md:top-[42%] md:w-[245vw] md:max-w-[1800px] md:-translate-y-1/2 aspect-square">
        <img
          src={heroBg}
          alt=""
          className="h-full w-full object-contain"
          style={{
            opacity: 0.40,
            maskImage: 'radial-gradient(ellipse 46% 36% at center, black 18%, rgba(0,0,0,0.5) 48%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 46% 36% at center, black 18%, rgba(0,0,0,0.5) 48%, transparent 100%)',
          }}
          draggable={false}
        />
      </div>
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
      className={`hero-title font-display mt-4 text-[clamp(56px,18vw,96px)] md:text-[clamp(4rem,18vw,12rem)] leading-[0.85] tracking-wider ${glitchClass}`}
      data-text="DROP 001"
      style={{ willChange: 'transform, opacity' }}
    >
      DROP 001
    </motion.h1>
  )
}

/* ─── Manifesto Section ─── */
function UndergroundManifesto() {
  return (
    <section className="bg-black py-32 md:py-48 px-6 border-b border-white/5">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl text-left">
          {/* Section Label */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, ease: smooth }}
            className="flex items-center gap-3"
          >
            <span className="h-4 w-[2px] bg-red-600" />
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
              Underground / Drop 001
            </span>
          </motion.div>

          {/* Main Statement */}
          <div className="mt-12 flex flex-col gap-8 font-display text-4xl tracking-wider text-white sm:gap-12 sm:text-5xl md:text-8xl md:leading-[0.95]">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: 0.1, duration: 0.8, ease: smooth }}
            >
              BORN AFTER MIDNIGHT.
              <br />
              BUILT FOR THE UNDERGROUND.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: 0.25, duration: 0.8, ease: smooth }}
              className="font-display text-4xl tracking-wider text-white/60 sm:text-5xl md:text-7xl"
            >
              NOT FOR EVERYONE.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: 0.4, duration: 0.8, ease: smooth }}
              className="font-display text-2xl tracking-wider text-white/40 sm:text-3xl md:text-5xl"
            >
              DROP 001 COMING SOON.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  )
}

function LookbookSection() {
  return (
    <section className="bg-black px-6 py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.7, ease: smooth }}
        className="mx-auto max-w-7xl"
      >
        <div className="mb-12 max-w-4xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/40">
            LOOKBOOK / UNDERGROUND FILES
          </p>
          <h2 className="font-display mt-4 text-4xl tracking-wider text-white md:text-5xl">
            NIGHT SYSTEMS
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.6, delay: 0.08, ease: smooth }}
            className="relative overflow-hidden border border-white/10 bg-[#090909] aspect-[4/5] lg:aspect-[10/13]"
          >
            <img
              src={img5308}
              alt="Night systems editorial"
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
              <p className="inline-flex rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3em] text-white/70">
                AFTER HOURS
              </p>
            </div>
          </motion.div>

          <div className="grid gap-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.6, delay: 0.16, ease: smooth }}
              className="relative overflow-hidden border border-white/10 bg-[#090909] aspect-[4/5]"
            >
              <img
                src={img5251}
                alt="Red room underground scene"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
                <p className="inline-flex rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3em] text-white/70">
                  RED ROOM
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.6, delay: 0.24, ease: smooth }}
              className="relative overflow-hidden border border-white/10 bg-[#090909] aspect-[4/5]"
            >
              <img
                src={partyImg}
                alt="Signal lost dance floor"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
                <p className="inline-flex rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3em] text-white/70">
                  SIGNAL LOST
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.6, delay: 0.32, ease: smooth }}
              className="relative overflow-hidden border border-white/10 bg-[#090909] aspect-[4/5]"
            >
              <img
                src={tankTopEditorial}
                alt="SINNR editorial product"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
                <p className="inline-flex rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3em] text-white/70">
                  DROP 001
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6">
        <HeroVisual />

        <div className="pointer-events-auto absolute inset-x-0 top-0 z-30 border-b border-white/10 bg-black/60 px-4 py-3 backdrop-blur-sm md:hidden">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <img src={logo} alt="SINNR" className="h-8 w-auto" />
            <button
              type="button"
              className="font-mono text-xs uppercase tracking-[0.2em] text-white"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              MENU
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="pointer-events-auto absolute inset-x-0 top-14 z-30 border-b border-white/10 bg-black/95 py-4 md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6">
              <Link
                to="/shop"
                className="font-mono text-sm uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                SHOP
              </Link>
              <a
                href="#notify"
                className="font-mono text-sm uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                NOTIFY
              </a>
              <a
                href="https://www.instagram.com/sinnr.store?igsh=OWdzamY1dTN5YnZz"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                INSTAGRAM
              </a>
            </div>
          </div>
        )}

        <div className="absolute left-6 bottom-24 hidden flex-col gap-1 text-left text-xs uppercase tracking-[0.3em] text-white/50 sm:flex sm:max-w-xs md:bottom-28">
          <span className="font-display text-[10px] uppercase tracking-[0.35em] text-white/70">001</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-white/40">india / drop 001</span>
        </div>

        <div className="pointer-events-auto absolute left-1/2 bottom-10 right-auto top-auto -translate-x-1/2 hidden flex-col items-center gap-3.5 text-center sm:right-[8vw] sm:top-[66%] sm:left-auto sm:-translate-x-0 sm:-translate-y-1/2 sm:bottom-auto sm:items-end sm:text-right md:flex">
          <Link to="/shop" className="editorial-nav-link" data-text="menu">
            menu
          </Link>
          <a href="#notify" className="editorial-nav-link" data-text="notify">
            notify
          </a>
          <a
            href="https://www.instagram.com/sinnr.store?igsh=OWdzamY1dTN5YnZz"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-nav-link"
            data-text="instagram"
          >
            instagram
          </a>
        </div>

        <div className="relative z-10 mx-auto max-w-4xl text-center -translate-y-16 md:translate-y-0">
          {/* DROP 001 is the sole focus of the hero statement */}
          <HeroTitle />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 md:hidden">
          <Marquee />
        </div>
      </section>

      <div className="hidden md:block">
        <Marquee />
      </div>

      <UndergroundManifesto />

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

      <LookbookSection />

      <section id="notify" className="border-t border-white/10 bg-[#0d0d0d]">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="max-w-xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                Launch Alert
              </p>
              <h2 className="font-display mt-4 text-5xl tracking-wider text-white">
                BE FIRST IN LINE
              </h2>
              <p className="mt-6 max-w-lg font-mono text-sm leading-relaxed text-white/60">
                Drop 001 is a limited release. No restock. No second chances. Register your email to get notified the moment the collection goes live.
              </p>
            </div>
            <div className="rounded-[1rem] border border-white/10 bg-white/5 p-6 md:p-8">
              <NotifyForm id="home-notify" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
