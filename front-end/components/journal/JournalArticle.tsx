'use client'

import Link from 'next/link'
import { useApp } from '@/lib/context/AppContext'
import { JournalCard } from '@/components/journal/JournalCard'
import { BottleSlot } from '@/components/ui/BottleSlot'
import type { JournalEntry } from '@/types/product'
import { getFragranceArt } from '@/lib/data/gallery'
import { getJournalImage } from '@/lib/data/journal-images'

/** Articles written about one fragrance close on its painting. */
const paintingBySlug: Record<string, string> = {
  'cloud-fon-scent-of-air': 'cloud-fon',
  'beipu-oolong-what-the-leaf-keeps': 'beipu-oolong',
}

type Props = { entry: JournalEntry; related: JournalEntry[] }

export function JournalArticle({ entry, related }: Props) {
  const { lang } = useApp()
  const image = getJournalImage(entry.slug)
  const closing = getFragranceArt(paintingBySlug[entry.slug])
  const splitParagraphs = (text: string) =>
    text
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean)
  const paragraphs = splitParagraphs(entry.body[lang])
  const paragraphs2 = entry.body2 ? splitParagraphs(entry.body2[lang]) : []

  return (
    <main className="ordi-jpost">
      <nav className="ordi-jpost__crumbs">
        <Link href="/journal">
          {lang === 'en' ? 'Back to the journal' : 'กลับไปที่บันทึก'}
        </Link>
      </nav>

      <header className="ordi-jpost__head">
        <h1 className="ordi-display-lg">{entry.title[lang]}</h1>
        <p className="ordi-jcard__meta">
          {entry.date} · {entry.readtime}
        </p>
      </header>

      {image && (
        <div className="ordi-jpost__media">
          <BottleSlot
            placeholder={entry.title[lang]}
            image={image}
            alt={entry.title[lang]}
            sizes="(max-width: 768px) 100vw, 1100px"
            quality={90}
            priority
          />
        </div>
      )}

      <article className="ordi-jpost__body">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </article>

      {paragraphs2.length > 0 && (
        <article className="ordi-jpost__body">
          {paragraphs2.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </article>
      )}

      {closing && (
        <figure className="ordi-jpost__plate">
          <BottleSlot
            image={closing.painting}
            placeholder={entry.title[lang]}
            alt={closing.paintingAlt[lang]}
            sizes="(max-width: 767px) 100vw, 620px"
            quality={90}
          />
        </figure>
      )}

      {related.length > 0 && (
        <section className="ordi-jpost__related">
          <h2 className="ordi-display-md">
            {lang === 'en' ? 'More from the journal' : 'บันทึกอื่น ๆ'}
          </h2>
          <div className="ordi-jgrid is-pair">
            {related.map((r) => (
              <JournalCard key={r.id} entry={r} image={getJournalImage(r.slug)} />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
