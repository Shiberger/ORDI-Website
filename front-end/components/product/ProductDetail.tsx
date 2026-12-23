'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { getFragranceArt, getProductImage, type BottleSize } from '@/lib/data/gallery'
import { noteTiers, priceFor } from '@/lib/product'
import { useApp } from '@/lib/context/AppContext'
import { CHECKOUT_ENABLED } from '@/lib/commerce'
import { BuyButton } from '@/components/product/BuyButton'
import { ProductCard } from '@/components/product/ProductCard'
import { BottleSlot } from '@/components/ui/BottleSlot'
import { SectionHead } from '@/components/ui/SectionHead'
import { cn, formatPrice, isDarkHue } from '@/lib/utils'
import type { Product } from '@/types/product'

type Props = { product: Product }

export function ProductDetail({ product: p }: Props) {
  const { t, lang, wishlist, toggleWishlist, products } = useApp()
  const en = lang === 'en'
  const art = getFragranceArt(p.id)
  // Every photographed fragrance exists in both bottles, so the choice stands
  // even before the studio has entered prices.
  const sizes = p.sizes.length ? p.sizes.map((s) => s.ml) : art ? [50, 12] : []

  const [size, setSize] = useState(sizes[0] ?? 50)
  const [showBar, setShowBar] = useState(false)
  const actions = useRef<HTMLDivElement>(null)

  // Arriving from the 12 ml shelf keeps the 12 ml selected.
  useEffect(() => {
    const asked = Number(new URLSearchParams(window.location.search).get('size'))
    if (sizes.includes(asked)) setSize(asked)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- read once, on arrival
  }, [])

  // Phones only: once the button has scrolled away, a bar brings it back.
  useEffect(() => {
    const el = actions.current
    if (!el) return
    // Everything below the fold counts as in view, so the only way out is over
    // the top, however fast the page was scrolled.
    const observer = new IntersectionObserver(
      ([entry]) => setShowBar(!entry.isIntersecting),
      { rootMargin: '0px 0px 100000px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const bottle: BottleSize = size === 12 ? 12 : 50
  const price = priceFor(p, size)
  const priceLabel = price === null ? t.price_on_shopee : `${formatPrice(price)} ${t.currency}`
  const saved = wishlist.includes(p.id)
  const tiers = noteTiers(p.notes)
  const dark = isDarkHue(p.hue)

  // The next few along the shelf, wrapping round at the end.
  const at = products.findIndex((x) => x.id === p.id)
  const others = [...products.slice(at + 1), ...products.slice(0, Math.max(at, 0))].slice(0, 4)

  const tierDescription = {
    top: en
      ? 'The first impression, as the spray lands.'
      : 'ความประทับใจแรก เมื่อสเปรย์ลงสู่ผิว',
    heart: en ? 'The character. What people notice across the table.' : 'ตัวตนของกลิ่น สิ่งที่คนสังเกตเห็นข้ามโต๊ะ',
    base: en ? 'What stays on the pillow. The reason they ask.' : 'สิ่งที่ติดบนหมอน เหตุผลที่พวกเขาถาม',
  }

  return (
    <main className="ordi-product">
      <section className="ordi-product__top">
        <div className="ordi-product__gallery">
          <div className="ordi-product__frame is-lead">
            <BottleSlot
              image={getProductImage(p, bottle)}
              placeholder={p.name}
              alt={`${p.name}, ${size} ml eau de parfum`}
              sizes="(max-width: 900px) 100vw, 58vw"
              quality={85}
              priority
            />
          </div>
          {art && (
            <>
              <div className="ordi-product__frame">
                <BottleSlot
                  image={art.painting}
                  placeholder={p.name}
                  alt={art.paintingAlt[lang]}
                  sizes="(max-width: 900px) 100vw, 29vw"
                />
              </div>
              <div className="ordi-product__frame">
                <BottleSlot
                  image={art.object[bottle]}
                  placeholder={p.name}
                  alt={
                    en
                      ? `${p.name}, ${size} ml bottle and carton from above`
                      : `${p.name} ขวดและกล่องขนาด ${size} มล. จากมุมบน`
                  }
                  sizes="(max-width: 900px) 100vw, 40vw"
                />
              </div>
            </>
          )}
        </div>

        <div className="ordi-product__panel">
          <div>
            <h1 className="ordi-product__name">
              {p.name}
              {art?.nativeName && (
                <span lang={art.nativeName.lang} className="ordi-native">
                  {art.nativeName.text}
                </span>
              )}
            </h1>
            <p className="ordi-product__family">{p.family[lang]}</p>
          </div>
          <p className="ordi-product__tagline">{p.tagline[lang]}</p>
          <p className="ordi-product__story">{p.story[lang]}</p>

          {sizes.length > 0 && (
            <fieldset className="ordi-product__sizes">
              <legend>{t.product.select_size}</legend>
              {sizes.map((ml) => {
                const own = priceFor(p, ml)
                return (
                  <label key={ml} className="ordi-sizebtn">
                    <input
                      type="radio"
                      name="size"
                      value={ml}
                      checked={size === ml}
                      onChange={() => setSize(ml)}
                    />
                    <span className="ordi-sizebtn__ml">{ml} ml</span>
                    {own !== null && (
                      <span className="ordi-sizebtn__price">
                        {formatPrice(own)} {t.currency}
                      </span>
                    )}
                  </label>
                )
              })}
            </fieldset>
          )}

          <div className="ordi-product__actions" ref={actions}>
            <BuyButton product={p} ml={size} />
            <button
              type="button"
              className="ordi-btn ordi-btn--icon"
              onClick={() => toggleWishlist(p.id)}
              aria-pressed={saved}
              aria-label={saved ? t.cta.wishlisted : t.cta.wishlist}
              title={saved ? t.cta.wishlisted : t.cta.wishlist}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path
                  d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"
                  fill={saved ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
            </button>
          </div>

          {!CHECKOUT_ENABLED && p.status === 'available' && (
            <p className="ordi-product__shopnote">
              {price === null && `${t.price_on_shopee}. `}
              {t.shopee_note}
            </p>
          )}

          <ul className="ordi-product__perks">
            <li>{t.product.ships}</li>
            <li>{t.product.included}</li>
            <li>
              {en ? 'Hand-bottled in numbered batches' : 'บรรจุด้วยมือ ระบุหมายเลขล็อต'}
            </li>
          </ul>
        </div>
      </section>

      {art && (
        <section
          className={cn('ordi-moment ordi-bleed', dark && 'is-dark')}
          style={{ '--tone': p.hue } as CSSProperties}
        >
          <div className="ordi-moment__media">
            <BottleSlot
              image={art.moment}
              placeholder={p.name}
              alt=""
              sizes="(max-width: 900px) 100vw, 50vw"
              quality={85}
            />
          </div>
          <div className="ordi-moment__copy" data-reveal>
            <h2>{art.momentTitle[lang]}</h2>
            <p>{art.momentLine[lang]}</p>
          </div>
        </section>
      )}

      {tiers.length > 0 && (
        <section className={cn('ordi-notes', !art && 'is-plain')}>
          <div className="ordi-notes__copy" data-reveal>
            <h2 className="ordi-display-lg">
              {tiers.length > 1 ? t.product.notes_title : t.product.notes_unranked}
            </h2>
            {tiers.length > 1 ? (
              <dl className="ordi-notes__tiers">
                {tiers.map((tier) => (
                  <div key={tier.key}>
                    <dt>{t.product[tier.key]}</dt>
                    <dd>
                      <span className="ordi-notes__names">{tier.notes.join(', ')}</span>
                      <span className="ordi-notes__desc">{tierDescription[tier.key]}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <ul className="ordi-notes__list">
                {tiers[0].notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            )}
          </div>
          {art && (
            <div className="ordi-notes__media">
              <BottleSlot
                image={art.material}
                placeholder={p.name}
                alt=""
                sizes="(max-width: 900px) 100vw, 42vw"
              />
            </div>
          )}
        </section>
      )}

      {art && (
        <figure className="ordi-panorama ordi-bleed">
          <Image src={art.panorama} alt={art.paintingAlt[lang]} sizes="100vw" placeholder="blur" />
          <figcaption>
            {en
              ? `The ${p.name} painting, as it wraps the 50 ml sleeve.`
              : `ภาพวาดของ ${p.name} ที่โอบรอบปลอกขวด 50 มล.`}
          </figcaption>
        </figure>
      )}

      {others.length > 0 && (
        <section className="ordi-section">
          <SectionHead
            title={
              en ? (
                <>
                  Other <em>versions of you</em>
                </>
              ) : (
                'คุณในเวอร์ชันอื่น'
              )
            }
            right={
              <Link href="/shop" className="ordi-textlink">
                {t.cta.shop_all}
              </Link>
            }
          />
          <div className="ordi-shelf is-companions">
            {others.map((o) => (
              <ProductCard key={o.id} product={o} />
            ))}
          </div>
        </section>
      )}

      <div className={cn('ordi-buybar', showBar && 'is-visible')} inert={!showBar}>
        <div>
          <strong>{p.name}</strong>
          <span>
            {size} ml · {priceLabel}
          </span>
        </div>
        <BuyButton product={p} ml={size} />
      </div>
    </main>
  )
}
