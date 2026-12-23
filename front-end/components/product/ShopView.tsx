'use client'

import Link from 'next/link'
import { useApp } from '@/lib/context/AppContext'
import type { BottleSize } from '@/lib/data/gallery'
import { ProductCard } from '@/components/product/ProductCard'

const SIZES: BottleSize[] = [50, 12]

type Props = { size: BottleSize }

/** The whole collection in one bottle size; the toggle swaps photo and price together. */
export function ShopView({ size }: Props) {
  const { lang, products } = useApp()
  const en = lang === 'en'

  return (
    <main className="ordi-shop">
      <header className="ordi-shop__head">
        <h1 className="ordi-display-xl">
          {en ? (
            <>
              The Gallery <em>Series</em>
            </>
          ) : (
            'คอลเลกชั่น The Gallery Series'
          )}
        </h1>
        <nav className="ordi-toggle" aria-label={en ? 'Bottle size' : 'ขนาดขวด'}>
          {SIZES.map((ml) => (
            <Link
              key={ml}
              href={`/shop?size=${ml}`}
              replace
              scroll={false}
              aria-current={size === ml ? 'true' : undefined}
            >
              {ml} ml
            </Link>
          ))}
        </nav>
      </header>

      <div className="ordi-shelf">
        {products.map((p, i) => (
          <ProductCard key={p.id} product={p} size={size} priority={i < 3} />
        ))}
      </div>
    </main>
  )
}
