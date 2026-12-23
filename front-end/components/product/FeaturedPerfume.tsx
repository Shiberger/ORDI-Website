'use client'

import Link from 'next/link'
import type { CSSProperties } from 'react'
import { useApp } from '@/lib/context/AppContext'
import { getFragranceArt, getProductImage } from '@/lib/data/gallery'
import { noteTiers, priceFrom } from '@/lib/product'
import { BottleSlot } from '@/components/ui/BottleSlot'
import { cn, formatPrice, isDarkHue } from '@/lib/utils'
import type { Product } from '@/types/product'

type Props = { product: Product }

/**
 * The home-page feature — one fragrance on its own colour, ahead of the
 * collection. Which product lands here is the `featured` flag, set from the
 * dashboard.
 */
export function FeaturedPerfume({ product: p }: Props) {
  const { t, lang } = useApp()
  const art = getFragranceArt(p.id)
  const from = priceFrom(p)
  const href = `/shop/${p.id}`
  const status =
    p.status === 'coming-soon'
      ? t.coming_soon
      : p.status === 'sold-out'
        ? t.sold_out
        : t.now_available

  return (
    <section
      className={cn('ordi-featured ordi-bleed', isDarkHue(p.hue) && 'is-dark')}
      style={{ '--tone': p.hue } as CSSProperties}
    >
      <Link href={href} className="ordi-featured__media" tabIndex={-1} aria-hidden="true">
        <BottleSlot
          image={art?.campaign ?? art?.moment ?? getProductImage(p)}
          placeholder={p.name}
          alt=""
          sizes="(max-width: 900px) 100vw, 50vw"
          quality={88}
        />
      </Link>

      <div className="ordi-featured__copy" data-reveal>
        <p className="ordi-label">{status}</p>
        <h2 className="ordi-featured__name">
          {p.name}
          {art?.nativeName && (
            <span lang={art.nativeName.lang} className="ordi-native">
              {art.nativeName.text}
            </span>
          )}
        </h2>
        <p className="ordi-featured__tagline">{p.tagline[lang]}</p>
        <p className="ordi-featured__story">{p.story[lang]}</p>
        <p className="ordi-featured__notes">
          {noteTiers(p.notes)
            .flatMap((tier) => tier.notes)
            .join(', ')}
        </p>
        <div className="ordi-featured__foot">
          <Link href={href} className="ordi-btn ordi-btn--primary">
            {t.cta.discover} {p.name}
          </Link>
          {from !== null && (
            <span className="ordi-featured__price">
              {t.from} {formatPrice(from)} {t.currency}
            </span>
          )}
        </div>
      </div>
    </section>
  )
}
