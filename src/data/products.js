import tankTop from '../assets/tank-top.jpg'
import tankTopEditorial from '../assets/tank-top2.PNG'
import flameCap from '../assets/caps.PNG'
import tripleCap from '../assets/caps-2.PNG'

/**
 * Product catalog — structured for future headless Shopify integration.
 * Fields mirror common Shopify Storefront API product shape.
 */

export const DROP_STATUS = 'coming_soon'

export const products = [
  {
    id: 'gid://shopify/Product/2001',
    title: 'SINNR Tank Top',
    slug: 'sinnr-tank-top',
    handle: 'sinnr-tank-top',
    price: null,
    compareAtPrice: null,
    currency: 'USD',
    images: [
      {
        id: 'gid://shopify/ProductImage/2001',
        url: tankTop,
        alt: 'SINNR Tank Top — front view',
      },
    ],
    description:
      'A sculpted utility tank built for stage-ready energy and everyday motion. Lightweight, tonal finish, and a silhouette made to layer or wear solo.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    status: 'coming_soon',
    details: ['Breathable cut', 'Premium knit', 'Drop 001 exclusive', 'Unisex'],
    category: 'tops',
  },
  {
    id: 'gid://shopify/Product/2002',
    title: 'SINNR Tank Top / Editorial',
    slug: 'sinnr-tank-top-editorial',
    handle: 'sinnr-tank-top-editorial',
    price: null,
    compareAtPrice: null,
    currency: 'USD',
    images: [
      {
        id: 'gid://shopify/ProductImage/2002',
        url: tankTopEditorial,
        alt: 'SINNR Tank Top Editorial — campaign view',
      },
    ],
    description:
      'A statement tank for the drop editorial set. Premium cut, raw edge detail, and a monochrome silhouette built for the campaign.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    status: 'coming_soon',
    details: ['Editorial styling', 'Rich matte fabric', 'Limited drop', 'Layer-ready'],
    category: 'tops',
  },
  {
    id: 'gid://shopify/Product/2003',
    title: 'SINNR Flame Cap',
    slug: 'sinnr-flame-cap',
    handle: 'sinnr-flame-cap',
    price: null,
    compareAtPrice: null,
    currency: 'USD',
    images: [
      {
        id: 'gid://shopify/ProductImage/2003',
        url: flameCap,
        alt: 'SINNR Flame Cap — profile view',
      },
    ],
    description:
      'Structured low-profile cap with subtle flame embroidery and adjustable fit. A drop staple with an edge for the immediate release.',
    sizes: ['One Size'],
    status: 'coming_soon',
    details: ['Structured 6-panel', 'Embroidered detail', 'Adjustable strap', 'Drop 001 exclusive'],
    category: 'accessories',
  },
  {
    id: 'gid://shopify/Product/2004',
    title: 'SINNR Triple Cap',
    slug: 'sinnr-triple-cap',
    handle: 'sinnr-triple-cap',
    price: null,
    compareAtPrice: null,
    currency: 'USD',
    images: [
      {
        id: 'gid://shopify/ProductImage/2004',
        url: tripleCap,
        alt: 'SINNR Triple Cap — product detail',
      },
    ],
    description:
      'Three-stripe inspired cap with a premium finish and tonal branding. Clean, bold, and built to drop with the first SINNR release.',
    sizes: ['One Size'],
    status: 'coming_soon',
    details: ['Premium canvas', 'Tonal branding', 'Adjustable fit', 'Limited edition'],
    category: 'accessories',
  },
]

export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug || product.handle === slug)
}

export function formatPrice(price, currency = 'USD') {
  if (price == null) return null
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(price)
}
