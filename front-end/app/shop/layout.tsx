import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Shop',
  description: 'The Gallery Series: six eaux de parfum in 50 ml and 12 ml, bottled by hand in Bangkok.',
}

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return children
}
