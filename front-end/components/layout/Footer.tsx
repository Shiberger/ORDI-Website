'use client'

import Link from 'next/link'
import { useApp } from '@/lib/context/AppContext'
import { SHOPEE_STORE_URL } from '@/lib/commerce'
import { INSTAGRAM_URL, TIKTOK_URL } from '@/lib/social'
import { BrandMark } from '@/components/ui/BrandMark'
import { LangToggle } from '@/components/ui/LangToggle'

export function Footer() {
  const { t, lang } = useApp()
  const en = lang === 'en'

  const follow = [
    { href: INSTAGRAM_URL, label: 'Instagram' },
    { href: TIKTOK_URL, label: 'TikTok' },
    { href: SHOPEE_STORE_URL, label: 'Shopee' },
  ]

  return (
    <footer className="ordi-footer">
      <div className="ordi-footer__top">
        <Link href="/" className="ordi-footer__brand">
          <BrandMark variant="lockup" />
        </Link>
        <nav className="ordi-footer__cols" aria-label="Footer">
          <div className="ordi-footer__col">
            <h2>{t.nav.shop}</h2>
            <Link href="/shop">{en ? 'All fragrances' : 'น้ำหอมทั้งหมด'}</Link>
            <Link href="/shop?size=50">50 ml</Link>
            <Link href="/shop?size=12">12 ml</Link>
          </div>
          <div className="ordi-footer__col">
            <h2>ORDI</h2>
            <Link href="/about">{t.nav.about}</Link>
            <Link href="/journal">{t.nav.journal}</Link>
            <Link href="/contact">{t.nav.contact}</Link>
          </div>
          <div className="ordi-footer__col">
            <h2>{en ? 'Follow' : 'ติดตาม'}</h2>
            {follow.map((f) => (
              <a key={f.href} href={f.href} target="_blank" rel="noopener noreferrer">
                {f.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
      <div className="ordi-footer__bottom">
        {/* Pages are prerendered, so the year may tick over before a rebuild. */}
        <span suppressHydrationWarning>© {new Date().getFullYear()} ORDI</span>
        <span className="ordi-footer__origin">{t.origin}</span>
        <LangToggle />
      </div>
    </footer>
  )
}
