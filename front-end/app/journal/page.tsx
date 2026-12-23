'use client'

import Link from 'next/link'
import { useApp } from '@/lib/context/AppContext'
import { JournalCard } from '@/components/journal/JournalCard'
import { getJournalImage } from '@/lib/data/journal-images'
import { BottleSlot } from '@/components/ui/BottleSlot'
import FeatureImage from '@/assets/journal/cloud-fon_feature_article.webp'

export default function JournalPage() {
  const { lang, journal } = useApp()
  const feature = journal[0]
  return (
    <main className="ordi-journal">
      <header className="ordi-journal__head">
        <h1 className="ordi-display-xl">
          {lang === 'en' ? (
            <>
              Slowly, <em>about smelling</em>
            </>
          ) : (
            'ช้า ๆ เกี่ยวกับการได้กลิ่น'
          )}
        </h1>
      </header>
      <Link href={`/journal/${feature.slug}`} className="ordi-journal__feature">
        <div className="ordi-journal__feature-media">
          <BottleSlot
            placeholder="Feature article"
            image={FeatureImage}
            alt={feature.title[lang]}
            sizes="(max-width: 768px) 100vw, 760px"
            quality={90}
          />
        </div>
        <div className="ordi-journal__feature-copy">
          <h2 className="ordi-display-lg">{feature.title[lang]}</h2>
          <p>{feature.excerpt[lang]}</p>
          <p className="ordi-jcard__meta">
            {feature.date} · {feature.readtime}
          </p>
        </div>
      </Link>

      <div className="ordi-jgrid">
        {journal.slice(1).map((j) => (
          <JournalCard key={j.id} entry={j} image={getJournalImage(j.slug)} />
        ))}
      </div>
    </main>
  )
}
