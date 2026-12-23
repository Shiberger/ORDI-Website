'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { ShopView } from '@/components/product/ShopView'

function ShopFromQuery() {
  const size = useSearchParams().get('size') === '12' ? 12 : 50
  return <ShopView size={size} />
}

// The query string is unknown while prerendering, so the 50 ml shelf is what
// ships in the HTML and what search engines read.
export default function ShopPage() {
  return (
    <Suspense fallback={<ShopView size={50} />}>
      <ShopFromQuery />
    </Suspense>
  )
}
