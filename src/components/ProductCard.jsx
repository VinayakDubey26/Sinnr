import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ComingSoonBadge from './ComingSoonBadge'

export default function ProductCard({ product, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/shop/${product.slug}`} className="group block">
        <div className="relative overflow-hidden border border-white/10 bg-transparent transition-all duration-300 hover:border-white/20">
          <motion.div
            whileHover={{ scale: 1.045 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative overflow-hidden aspect-[4/5]"
          >
            <img
              src={product.images?.[0]?.url}
              alt={product.images?.[0]?.alt || product.title}
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out"
            />
            <div className="pointer-events-none absolute inset-0 bg-black/15 opacity-100 transition-opacity duration-500 group-hover:opacity-0" />
          </motion.div>
          <div className="absolute left-3 top-3">
            <ComingSoonBadge className="px-2 py-0.5 text-[9px] uppercase tracking-[0.35em] text-white/75 border-white/15" />
          </div>
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-base uppercase tracking-[0.32em] text-white transition-transform duration-300 group-hover:-translate-y-1">
              {product.title}
            </h3>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
              Drop 001
            </p>
          </div>
          <span className="whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.3em] text-white/60 transition-opacity duration-300 group-hover:text-white/80">
            Soon
          </span>
        </div>
      </Link>
    </motion.article>
  )
}
