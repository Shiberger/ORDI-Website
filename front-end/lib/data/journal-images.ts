import type { StaticImageData } from 'next/image'
import Jrn000 from '@/assets/journal/jrn-000.webp'
import Jrn001 from '@/assets/journal/jrn-001.webp'
import Jrn002 from '@/assets/journal/jrn-002.webp'
import Jrn003 from '@/assets/journal/jrn-003.webp'
import Jrn004 from '@/assets/journal/jrn-004.webp'
import CloudFonFeature from '@/assets/journal/cloud-fon_feature_article.webp'
import BeipuFeature from '@/assets/journal/beipu-oolong_feature_article.webp'

const heroBySlug: Record<string, StaticImageData> = {
  'ordi-perfume-for-ordinary-people': Jrn000,
  'good-boy-hot-dilf-two-versions-of-warmth': Jrn001,
  'two-ways-of-feeling-close': Jrn002,
  'cloud-fon-scent-of-air': Jrn003,
  'beipu-oolong-what-the-leaf-keeps': Jrn004,
}

/** Taller still for the entry that leads the journal index. */
const featureBySlug: Record<string, StaticImageData> = {
  'cloud-fon-scent-of-air': CloudFonFeature,
  'beipu-oolong-what-the-leaf-keeps': BeipuFeature,
}

/** 16:9 hero for an entry. Undefined for entries written in the dashboard. */
export function getJournalImage(slug: string): StaticImageData | undefined {
  return heroBySlug[slug]
}

/** Falls back to the hero, so the lead entry never borrows another one's photograph. */
export function getJournalFeatureImage(slug: string): StaticImageData | undefined {
  return featureBySlug[slug] ?? heroBySlug[slug]
}
