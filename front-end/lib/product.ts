import type { Product, ProductNotes } from '@/types/product'

export type NoteTier = { key: 'top' | 'heart' | 'base'; notes: string[] }

/**
 * The tiers that actually hold notes. A fragrance whose notes are unranked
 * keeps them all in one tier, so a single result means "do not draw a pyramid".
 */
export function noteTiers(notes: ProductNotes): NoteTier[] {
  return (['top', 'heart', 'base'] as const)
    .map((key) => ({ key, notes: notes[key] }))
    .filter((tier) => tier.notes.length > 0)
}

/** Lowest price across sizes, or null while the studio has not set one. */
export function priceFrom(product: Pick<Product, 'sizes'>): number | null {
  return product.sizes.length ? Math.min(...product.sizes.map((s) => s.price)) : null
}

export function priceFor(product: Pick<Product, 'sizes'>, ml: number): number | null {
  return product.sizes.find((s) => s.ml === ml)?.price ?? null
}
