import { Link, useParams, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductPlaceholder from '../components/ProductPlaceholder'
import ComingSoonBadge from '../components/ComingSoonBadge'
import NotifyForm from '../components/NotifyForm'
import { getProductBySlug } from '../data/products'

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)

  if (!product) {
    return <Navigate to="/shop" replace />
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-12 md:py-20">
      <Link
        to="/shop"
        className="mb-8 inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-white"
      >
        &larr; Back to Shop
      </Link>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="relative border border-white/10"
        >
          <ProductPlaceholder title={product.title} className="aspect-[3/4] w-full" />
          <div className="absolute top-4 left-4">
            <ComingSoonBadge />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
            Drop 001
          </p>
          <h1 className="font-display mt-2 text-4xl tracking-wider md:text-5xl">
            {product.title}
          </h1>

          <p className="mt-4 font-mono text-sm text-white/40">Price — Coming Soon</p>

          <p className="mt-8 font-mono text-xs leading-relaxed text-white/60">
            {product.description}
          </p>

          <div className="mt-10">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
              Size
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  disabled
                  className="cursor-not-allowed border border-white/10 px-4 py-2 font-mono text-xs text-white/30"
                  aria-disabled="true"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              disabled
              className="cursor-not-allowed border border-white/10 bg-white/5 px-8 py-4 font-mono text-xs uppercase tracking-[0.2em] text-white/30"
              aria-disabled="true"
            >
              Add to Cart — Coming Soon
            </button>
            <Link
              to="/notify"
              className="border border-white bg-white px-8 py-4 text-center font-mono text-xs uppercase tracking-[0.2em] text-black transition-all hover:bg-transparent hover:text-white"
            >
              Notify Me
            </Link>
          </div>

          <div className="mt-12 border-t border-white/10 pt-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
              Details
            </p>
            <ul className="mt-4 space-y-2">
              {product.details.map((detail) => (
                <li
                  key={detail}
                  className="flex items-center gap-3 font-mono text-xs text-white/60"
                >
                  <span className="h-px w-4 bg-white/20" />
                  {detail}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 border border-white/10 bg-white/[0.02] p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
              Get notified for this drop
            </p>
            <NotifyForm id={`product-${product.slug}-notify`} className="mt-4" compact />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
