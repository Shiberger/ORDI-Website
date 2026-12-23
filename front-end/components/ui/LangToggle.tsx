'use client'

import { useApp } from '@/lib/context/AppContext'
import type { Lang } from '@/types/product'

const LANGS: { id: Lang; short: string; name: string }[] = [
  { id: 'en', short: 'EN', name: 'English' },
  { id: 'th', short: 'TH', name: 'ภาษาไทย' },
]

export function LangToggle() {
  const { lang, pendingLang, setLang } = useApp()
  const shown = pendingLang ?? lang
  return (
    <div className="ordi-lang" role="group" aria-label="Language">
      {LANGS.map((l) => (
        <button
          key={l.id}
          type="button"
          aria-pressed={shown === l.id}
          aria-label={l.name}
          onClick={() => setLang(l.id)}
        >
          {l.short}
        </button>
      ))}
    </div>
  )
}
