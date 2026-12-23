'use client'

import { useApp } from '@/lib/context/AppContext'
import { CHECKOUT_ENABLED, SHOPEE_STORE_URL } from '@/lib/commerce'
import type { Product } from '@/types/product'

type Props = { product: Product; ml: number }

/** The one buying action for a product, wherever orders are being taken. */
export function BuyButton({ product: p, ml }: Props) {
  const { t, addToCart } = useApp()
  const className = 'ordi-btn ordi-btn--primary ordi-btn--lg'

  if (p.status !== 'available') {
    return (
      <button type="button" className={className} disabled>
        {p.status === 'coming-soon' ? t.coming_soon : t.sold_out}
      </button>
    )
  }
  // A product without a price cannot go through our own checkout.
  if (CHECKOUT_ENABLED && p.sizes.some((s) => s.ml === ml)) {
    return (
      <button type="button" className={className} onClick={() => addToCart(p.id, ml)}>
        {t.cta.add_to_cart}
      </button>
    )
  }
  return (
    <a className={className} href={SHOPEE_STORE_URL} target="_blank" rel="noopener noreferrer">
      {t.cta.order_on_shopee}
    </a>
  )
}
