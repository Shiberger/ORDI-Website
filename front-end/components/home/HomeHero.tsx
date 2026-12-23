'use client'

import Link from 'next/link'
import { getImageProps } from 'next/image'
import { useApp } from '@/lib/context/AppContext'
import Wide from '@/assets/gallery/exhibition-wide.webp'
import Tall from '@/assets/gallery/exhibition-tall.webp'

/**
 * All six bottles under one light, with the campaign title on the wall above.
 * Portrait screens get the centre panel instead of a crop of the wide frame,
 * which would cut through cartons.
 */
export function HomeHero() {
  const { t, lang } = useApp()
  const alt =
    lang === 'en'
      ? 'ORDI 50 ml bottles and their painted cartons on travertine steps in warm window light'
      : 'ขวด ORDI ขนาด 50 มล. กับกล่องภาพวาดบนขั้นหินทราเวอร์ทีน ในแสงอุ่นจากหน้าต่าง'

  const common = { alt, sizes: '100vw', quality: 85, loading: 'eager' as const }
  const {
    props: { srcSet: wide },
  } = getImageProps({ ...common, src: Wide })
  const {
    props: { srcSet: tall, ...img },
  } = getImageProps({ ...common, src: Tall })

  return (
    <section className="ordi-hero ordi-bleed">
      <picture>
        <source media="(min-aspect-ratio: 11/10)" srcSet={wide} sizes="100vw" />
        <img {...img} srcSet={tall} fetchPriority="high" className="ordi-hero__image" />
      </picture>
      <div className="ordi-hero__copy">
        <h1 className="ordi-hero__title">
          {lang === 'en' ? (
            <>
              A Gallery <em>of Scents</em>
            </>
          ) : (
            'หอศิลป์แห่งกลิ่น'
          )}
        </h1>
        <p>{lang === 'en' ? 'Six fragrances, each with its own painting.' : 'หกกลิ่น หกภาพวาด'}</p>
        <Link href="/shop" className="ordi-btn ordi-btn--light">
          {t.cta.shop_all}
        </Link>
      </div>
    </section>
  )
}
