'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useApp } from '@/lib/context/AppContext'
import { getFragranceArt, getProductImage, type BottleSize } from '@/lib/data/gallery'
import { priceFor, priceFrom } from '@/lib/product'
import { BottleSlot } from '@/components/ui/BottleSlot'
import { formatPrice } from '@/lib/utils'
import type { Product } from '@/types/product'

type Props = {
  product: Product
  /** Show this bottle and its own price. Omit for the 50 ml with a "from" price. */
  size?: BottleSize
  sizes?: string
  priority?: boolean
}

/** One fragrance on the shelf. Hovering trades the bottle for its painting. */
export function ProductCard({
  product: p,
  size,
  sizes = '(max-width: 600px) 50vw, (max-width: 1100px) 50vw, 33vw',
  priority,
}: Props) {
  const { t, lang } = useApp()
  const art = getFragranceArt(p.id)
  const price = size ? priceFor(p, size) : priceFrom(p)
  const status =
    p.status === 'coming-soon' ? t.coming_soon : p.status === 'sold-out' ? t.sold_out : null

  return (
    <Link className="ordi-pcard" href={`/shop/${p.id}${size === 12 ? '?size=12' : ''}`}>
      <div className="ordi-pcard__media">
        <BottleSlot
          image={getProductImage(p, size)}
          placeholder={p.name}
          alt={`${p.name}, ${size ?? 50} ml eau de parfum`}
          sizes={sizes}
          priority={priority}
        />
        {art && (
          <Image
            src={art.painting}
            alt=""
            fill
            sizes={sizes}
            className="ordi-pcard__painting"
          />
        )}
        {status && <span className="ordi-pcard__status">{status}</span>}
      </div>
      <div className="ordi-pcard__meta">
        <h3 className="ordi-pcard__name">{p.name}</h3>
        <p className="ordi-pcard__tagline">{p.tagline[lang]}</p>
        <p className="ordi-pcard__price">
          {price === null ? (
            <span>{t.price_on_shopee}</span>
          ) : (
            <>
              {!size && <span>{t.from} </span>}
              {formatPrice(price)} {t.currency}
            </>
          )}
        </p>
      </div>
    </Link>
  )
}
