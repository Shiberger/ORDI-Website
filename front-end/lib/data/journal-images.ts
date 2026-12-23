import type { StaticImageData } from 'next/image'
import Jrn000 from '@/assets/journal/jrn-000.webp'
import Jrn001 from '@/assets/journal/jrn-001.webp'
import Jrn002 from '@/assets/journal/jrn-002.webp'
import Jrn003 from '@/assets/journal/jrn-003.webp'

const heroBySlug: Record<string, StaticImageData> = {
  'ordi-perfume-for-ordinary-people': Jrn000,
  'good-boy-hot-dilf-two-versions-of-warmth': Jrn001,
  'two-ways-of-feeling-close': Jrn002,
  'cloud-fon-scent-of-air': Jrn003,
}

/** 16:9 hero for an entry. Undefined for entries written in the dashboard. */
export function getJournalImage(slug: string): StaticImageData | undefined {
  return heroBySlug[slug]
}
