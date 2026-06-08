/**
 * Product catalog — structured for future headless Shopify integration.
 * Fields mirror common Shopify Storefront API product shape.
 */

export const DROP_STATUS = 'coming_soon'

export const products = [
  {
    id: 'gid://shopify/Product/1001',
    title: 'SINNR Oversized Tee',
    slug: 'sinnr-oversized-tee',
    handle: 'sinnr-oversized-tee',
    price: null,
    compareAtPrice: null,
    currency: 'USD',
    images: [
      {
        id: 'gid://shopify/ProductImage/1001',
        url: null,
        alt: 'SINNR Oversized Tee — front view',
      },
    ],
    description:
      'Heavyweight oversized tee built for the underground. Drop-shoulder cut, raw edge finish, SINNR branding on chest. Unisex. Limited to Drop 001.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    status: 'coming_soon',
    details: [
      'Oversized fit',
      'Heavyweight fabric',
      'Limited drop',
      'Unisex',
    ],
    category: 'tops',
  },
  {
    id: 'gid://shopify/Product/1002',
    title: 'SINNR Hoodie',
    slug: 'sinnr-hoodie',
    handle: 'sinnr-hoodie',
    price: null,
    compareAtPrice: null,
    currency: 'USD',
    images: [
      {
        id: 'gid://shopify/ProductImage/1002',
        url: null,
        alt: 'SINNR Hoodie — front view',
      },
    ],
    description:
      'Premium heavyweight hoodie with kangaroo pocket and metal-tipped drawstrings. Embroidered SINNR mark. Built for cold warehouses and late sets.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    status: 'coming_soon',
    details: [
      'Oversized fit',
      'Heavyweight fabric',
      'Limited drop',
      'Unisex',
    ],
    category: 'tops',
  },
  {
    id: 'gid://shopify/Product/1003',
    title: 'SINNR Cargo Pants',
    slug: 'sinnr-cargo-pants',
    handle: 'sinnr-cargo-pants',
    price: null,
    compareAtPrice: null,
    currency: 'USD',
    images: [
      {
        id: 'gid://shopify/ProductImage/1003',
        url: null,
        alt: 'SINNR Cargo Pants — front view',
      },
    ],
    description:
      'Technical cargo pants with reinforced panels and utility pockets. Tapered leg, adjustable cuffs. Minimal branding. Drop 001 exclusive.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    status: 'coming_soon',
    details: [
      'Oversized fit',
      'Heavyweight fabric',
      'Limited drop',
      'Unisex',
    ],
    category: 'bottoms',
  },
  {
    id: 'gid://shopify/Product/1004',
    title: 'SINNR Cap',
    slug: 'sinnr-cap',
    handle: 'sinnr-cap',
    price: null,
    compareAtPrice: null,
    currency: 'USD',
    images: [
      {
        id: 'gid://shopify/ProductImage/1004',
        url: null,
        alt: 'SINNR Cap — front view',
      },
    ],
    description:
      'Structured 6-panel cap with embroidered SINNR logo. Adjustable strap. Low profile, high attitude.',
    sizes: ['One Size'],
    status: 'coming_soon',
    details: [
      'Structured fit',
      'Heavyweight fabric',
      'Limited drop',
      'Unisex',
    ],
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
