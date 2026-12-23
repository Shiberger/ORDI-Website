'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { useApp } from '@/lib/context/AppContext'
import { CHECKOUT_ENABLED, SHOPEE_STORE_URL } from '@/lib/commerce'
import { BrandMark } from '@/components/ui/BrandMark'
import { cn } from '@/lib/utils'

export function MobileMenu() {
  const { menuOpen, setMenuOpen, setDrawerOpen, cartCount, t, lang } = useApp()
  const pathname = usePathname()

  useEffect(() => {
    if (!menuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen, setMenuOpen])

  const links = [
    { href: '/shop', label: t.nav.shop },
    { href: '/journal', label: t.nav.journal },
    { href: '/about', label: t.nav.about },
    { href: '/contact', label: t.nav.contact },
  ]

  const close = () => setMenuOpen(false)

  const openCart = () => {
    setMenuOpen(false)
    setDrawerOpen(true)
  }

  return (
    <div
      className={cn('ordi-mobilemenu', menuOpen && 'is-open')}
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'en' ? 'Menu' : 'เมนู'}
      inert={!menuOpen}
    >
      <header className="ordi-mobilemenu__head">
        <Link href="/" onClick={close} className="ordi-mobilemenu__brand">
          <BrandMark />
        </Link>
        <button type="button" className="ordi-mobilemenu__close" onClick={close}>
          {lang === 'en' ? 'Close' : 'ปิด'}
        </button>
      </header>

      <nav className="ordi-mobilemenu__links" aria-label="Main">
        {links.map((l) => {
          const isActive = pathname === l.href || pathname.startsWith(`${l.href}/`)
          return (
            <Link
              key={l.href}
              href={l.href}
              onClick={close}
              aria-current={isActive ? 'page' : undefined}
              className="ordi-mobilemenu__link"
            >
              {l.label}
            </Link>
          )
        })}
      </nav>

      <footer className="ordi-mobilemenu__foot">
        {CHECKOUT_ENABLED ? (
          <button
            type="button"
            className="ordi-btn ordi-btn--primary ordi-btn--full"
            onClick={openCart}
          >
            {t.nav.cart} ({cartCount})
          </button>
        ) : (
          <a
            className="ordi-btn ordi-btn--primary ordi-btn--full"
            href={SHOPEE_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            {t.cta.order_on_shopee}
          </a>
        )}
        <p>{t.origin}</p>
      </footer>
    </div>
  )
}
