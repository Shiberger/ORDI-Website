'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useApp } from '@/lib/context/AppContext'
import { getFragranceArt, type BottleSize } from '@/lib/data/gallery'
import { getJournalImage } from '@/lib/data/journal-images'
import { HomeHero } from '@/components/home/HomeHero'
import { FeaturedPerfume } from '@/components/product/FeaturedPerfume'
import { GalleryWall } from '@/components/product/GalleryWall'
import { ProductCard } from '@/components/product/ProductCard'
import { SectionHead } from '@/components/ui/SectionHead'
import { JournalCard } from '@/components/journal/JournalCard'

const SIZE_LEAD = 'cloud-fon'

export default function HomePage() {
  const { t, lang, products, journal } = useApp()
  const en = lang === 'en'
  // The dashboard flag wins; fall back to the first fragrance so the spotlight
  // is never empty on a catalogue where nobody has picked one yet.
  const spotlight = products.find((p) => p.featured) ?? products[0]
  const sizeArt = getFragranceArt(SIZE_LEAD)

  const bottles: { ml: BottleSize; line: string }[] = [
    { ml: 50, line: en ? 'The full bottle, in its painted sleeve.' : 'ขวดเต็ม ในปลอกภาพวาด' },
    { ml: 12, line: en ? 'The one that travels with you.' : 'ขวดที่พกไปกับคุณได้ทุกที่' },
  ]

  return (
    <main className="ordi-home">
      <HomeHero />

      <section className="ordi-statement" data-reveal>
        <p className="ordi-statement__line">
          {en
            ? "Perfume for people who don't want to smell like everyone else, and aren't quite sure what they do want to smell like."
            : 'น้ำหอมสำหรับคนที่ไม่อยากมีกลิ่นเหมือนใคร และยังไม่แน่ใจว่าตัวเองอยากมีกลิ่นแบบไหน'}
        </p>
        <Link href="/about" className="ordi-textlink">
          {en ? 'Meet the Bangkok studio' : 'รู้จักสตูดิโอของเราในกรุงเทพ'}
        </Link>
      </section>

      {spotlight && <FeaturedPerfume product={spotlight} />}

      <section className="ordi-section">
        <SectionHead
          title={
            en ? (
              <>
                One for each <em>version of you</em>
              </>
            ) : (
              'หนึ่งกลิ่น สำหรับแต่ละเวอร์ชันของคุณ'
            )
          }
          right={
            <Link href="/shop" className="ordi-textlink">
              {t.cta.shop_all}
            </Link>
          }
        />
        <div className="ordi-shelf">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <GalleryWall products={products} />

      {sizeArt && (
        <section className="ordi-section">
          <SectionHead
            title={
              en ? (
                <>
                  Two sizes, <em>one signature</em>
                </>
              ) : (
                'สองขนาด กลิ่นเดียวกัน'
              )
            }
          />
          <div className="ordi-sizes">
            {bottles.map((b) => (
              <Link key={b.ml} href={`/shop?size=${b.ml}`} className="ordi-sizes__item">
                <Image
                  src={sizeArt.object[b.ml]}
                  alt={en ? `CLOUD FON, ${b.ml} ml, seen from above` : `CLOUD FON ขนาด ${b.ml} มล.`}
                  sizes="(max-width: 767px) 100vw, 50vw"
                  placeholder="blur"
                />
                <span className="ordi-sizes__ml">{b.ml} ml</span>
                <span className="ordi-sizes__line">{b.line}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="ordi-press" data-reveal>
        <h2 className="ordi-visually-hidden">{en ? 'What people say' : 'เสียงจากผู้ใช้'}</h2>
        <blockquote>
          <p>
            {en
              ? "The 'Frédéric Malle' of the Thai fragrance scene. True artistic creations at an incredibly accessible price."
              : 'ขอแต่งตั้งให้เป็น "Frédéric Malle แห่งวงการน้ำหอมไทย" นี่คือน้ำหอมที่เป็นชิ้นงานศิลปะ (Art piece) ในราคาหลักร้อย'}
          </p>
          <cite>Mike Scents</cite>
        </blockquote>
        <blockquote>
          <p>
            {en
              ? "Wowed by every single scent. ORDI's creations are so sophisticated and intriguing a must-try."
              : 'ว้าวตั้งแต่กลิ่นแรกจนกลิ่นสุดท้าย ORDI ทำน้ำหอมออกมาได้มีชั้นเชิงและน่าค้นหามากครับ'}
          </p>
          <cite>Scented Story</cite>
        </blockquote>
        <blockquote>
          <p>
            {en
              ? 'A quality Thai brand for everyday use. Its unique scents are polite, elegant, yet deeply captivating.'
              : 'แบรนด์ไทยคุณภาพ ใช้ทุกวันตัวกลิ่นหลายกลิ่นมีเอกลักษณ์แถมยังสุภาพแต่มีเสน่ห์มาก ๆ'}
          </p>
          <cite>Kannapas Phumiphatsiriyakorn</cite>
        </blockquote>
      </section>

      {journal.length > 0 && (
        <section className="ordi-section">
          <SectionHead
            title={
              en ? (
                <>
                  Slowly, <em>about smelling</em>
                </>
              ) : (
                'ช้า ๆ เกี่ยวกับการได้กลิ่น'
              )
            }
            right={
              <Link href="/journal" className="ordi-textlink">
                {en ? 'Read the journal' : 'อ่านบันทึกทั้งหมด'}
              </Link>
            }
          />
          <div className="ordi-jgrid" data-reveal>
            {journal.slice(0, 3).map((j) => (
              <JournalCard key={j.id} entry={j} image={getJournalImage(j.slug)} />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
