'use client'

import type { StaticImageData } from 'next/image'
import Link from 'next/link'
import { useApp } from '@/lib/context/AppContext'
import { BottleSlot } from '@/components/ui/BottleSlot'
import type { JournalEntry } from '@/types/product'

type Props = { entry: JournalEntry; image?: StaticImageData }

export function JournalCard({ entry, image }: Props) {
  const { lang } = useApp()
  return (
    <Link className="ordi-jcard" href={`/journal/${entry.slug}`}>
      {image && (
        <div className="ordi-jcard__media">
          <BottleSlot
            image={image}
            placeholder={entry.title[lang]}
            alt=""
            sizes="(max-width: 767px) 100vw, 33vw"
          />
        </div>
      )}
      <h3 className="ordi-jcard__title">{entry.title[lang]}</h3>
      <p className="ordi-jcard__excerpt">{entry.excerpt[lang]}</p>
      <p className="ordi-jcard__meta">
        {entry.date} · {entry.readtime}
      </p>
    </Link>
  )
}
