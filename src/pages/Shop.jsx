import ProductCard from '../components/ProductCard'
import Marquee from '../components/Marquee'
import { products } from '../data/products'

export default function Shop() {
  return (
    <>
      <section className="border-b border-white/10 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
            Shop
          </p>
          <h1 className="font-display mt-2 text-5xl tracking-wider md:text-7xl">DROP 001</h1>
          <p className="mt-4 max-w-lg font-mono text-xs leading-relaxed text-white/50">
            Four pieces. One drop. Everything marked coming soon until launch day.
            Browse the collection — purchase opens when Drop 001 goes live.
          </p>
        </div>
      </section>

      <Marquee />

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            {products.length} Products
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            Status: Coming Soon
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>
    </>
  )
}
