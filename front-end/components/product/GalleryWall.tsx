'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'
import { useApp } from '@/lib/context/AppContext'
import { getFragranceArt } from '@/lib/data/gallery'
import type { Product } from '@/types/product'

type Props = { products: Product[] }

/**
 * The paintings, hung in a row you walk along. Each placard carries the scene
 * the fragrance belongs to. Fragrances without artwork are not hung.
 */
export function GalleryWall({ products }: Props) {
  const { lang } = useApp()
  const rail = useRef<HTMLUListElement>(null)

  const hung = products.flatMap((product) => {
    const art = getFragranceArt(product.id)
    return art ? [{ product, art }] : []
  })
  if (hung.length === 0) return null

  const walk = (direction: 1 | -1) => {
    const el = rail.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({
      left: direction * el.clientWidth * 0.7,
      behavior: reduced ? 'auto' : 'smooth',
    })
  }

  return (
    <section className="ordi-wall ordi-bleed">
      <header className="ordi-wall__head" data-reveal>
        <h2 className="ordi-display-lg">
          {lang === 'en' ? (
            <>
              Every scent has <em>a painting.</em>
            </>
          ) : (
            'ทุกกลิ่นมีภาพวาดของตัวเอง'
          )}
        </h2>
        <div className="ordi-wall__nav">
          <button
            type="button"
            onClick={() => walk(-1)}
            aria-label={lang === 'en' ? 'Previous paintings' : 'ภาพก่อนหน้า'}
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => walk(1)}
            aria-label={lang === 'en' ? 'Next paintings' : 'ภาพถัดไป'}
          >
            →
          </button>
        </div>
      </header>

      <ul className="ordi-wall__rail" ref={rail}>
        {hung.map(({ product: p, art }) => (
          <li key={p.id}>
            <Link href={`/shop/${p.id}`} className="ordi-wall__piece">
              <Image
                src={art.painting}
                alt={art.paintingAlt[lang]}
                sizes="(max-width: 767px) 72vw, 400px"
                placeholder="blur"
              />
              <span className="ordi-wall__placard">
                <span className="ordi-wall__title">{art.momentTitle[lang]}</span>
                <span className="ordi-wall__name">{p.name}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
