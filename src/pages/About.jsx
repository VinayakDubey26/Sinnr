import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Marquee from '../components/Marquee'

const manifesto = [
  {
    heading: 'NO COMPROMISE',
    body: 'SINNR exists at the intersection of underground culture and premium construction. Every piece is built for those who move against the grain — warehouse floors, metal stages, and everything in between.',
  },
  {
    heading: 'LIMITED BY DESIGN',
    body: 'We do not restock. We do not chase trends. Each drop is a finite statement — once it is gone, it is gone. Drop 001 marks the beginning.',
  },
  {
    heading: 'BUILT TO LAST',
    body: 'Heavyweight fabrics. Oversized silhouettes. Unisex cuts. Details that survive the night and the wash cycle. This is not fast fashion. This is armor.',
  },
]

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden px-6 py-20 md:py-32">
        <div
          className="absolute inset-0 opacity-20"
          aria-hidden="true"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 49px, rgba(255,255,255,0.03) 49px, rgba(255,255,255,0.03) 50px)',
          }}
        />
        <div className="relative mx-auto max-w-4xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
            About
          </p>
          <h1 className="font-display mt-4 text-5xl tracking-wider md:text-7xl">
            MANIFESTO
          </h1>
          <p className="mt-8 font-gothic text-lg leading-relaxed text-white/70 md:text-xl">
            Underground. Unapologetic. Permanent.
          </p>
        </div>
      </section>

      <Marquee />

      <section className="mx-auto max-w-4xl px-6 py-20 md:py-32">
        <div className="space-y-20">
          {manifesto.map((block, index) => (
            <motion.div
              key={block.heading}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h2 className="font-display text-3xl tracking-wider md:text-4xl">
                {block.heading}
              </h2>
              <p className="mt-4 font-mono text-xs leading-relaxed text-white/50 md:text-sm">
                {block.body}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 border border-white/10 p-8 md:p-12">
          <p className="font-gothic text-center text-sm uppercase tracking-[0.3em] text-white/60 md:text-base">
            &ldquo;Wear the sin. Own the night.&rdquo;
          </p>
          <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
            — SINNR
          </p>
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/notify"
            className="inline-block border border-white px-10 py-4 font-mono text-xs uppercase tracking-[0.2em] transition-all hover:bg-white hover:text-black"
          >
            Join Drop 001
          </Link>
        </div>
      </section>
    </>
  )
}
