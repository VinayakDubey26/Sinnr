import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductPlaceholder from './ProductPlaceholder'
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
        <div className="relative overflow-hidden border border-white/10 bg-black transition-colors group-hover:border-white/30">
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <ProductPlaceholder
              title={product.title}
              className="aspect-[3/4] w-full"
            />
          </motion.div>
          <div className="absolute top-4 right-4">
            <ComingSoonBadge />
          </div>
        </div>

        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-white transition-colors group-hover:text-white/80">
              {product.title}
            </h3>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-white/40">
              Drop 001
            </p>
          </div>
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-white/30">
            Soon
          </span>
        </div>
      </Link>
    </motion.article>
  )
}
