'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useApp } from '@/lib/context/AppContext'
import { CHECKOUT_ENABLED, SHOPEE_STORE_URL } from '@/lib/commerce'
import { BrandMark } from '@/components/ui/BrandMark'
import { LangToggle } from '@/components/ui/LangToggle'
import { cn } from '@/lib/utils'

export function Nav() {
  const { cartCount, setDrawerOpen, menuOpen, setMenuOpen, t } = useApp()
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '/shop', label: t.nav.shop },
    { href: '/journal', label: t.nav.journal },
    { href: '/about', label: t.nav.about },
    { href: '/contact', label: t.nav.contact },
    // Account link hidden until Phase 2 wires up Supabase Auth.
  ]

  // Only the home page opens on a full-bleed photograph.
  const overHero = pathname === '/' && !scrolled

  return (
    <header className={cn('ordi-nav', scrolled && 'is-scrolled', overHero && 'is-over')}>
      <div className="ordi-nav__inner">
        <button
          type="button"
          className="ordi-nav__burger"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <nav className="ordi-nav__links" aria-label="Main">
          {links.map((l) => {
            const isActive = pathname === l.href || pathname.startsWith(`${l.href}/`)
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive ? 'page' : undefined}
                className="ordi-nav__link"
              >
                {l.label}
              </Link>
            )
          })}
        </nav>

        <Link href="/" className="ordi-nav__brand">
          <BrandMark />
        </Link>

        <div className="ordi-nav__right">
          <LangToggle />
          {CHECKOUT_ENABLED ? (
            <button
              type="button"
              className="ordi-nav__buy"
              onClick={() => setDrawerOpen(true)}
            >
              {t.nav.cart} ({cartCount})
            </button>
          ) : (
            /* The cart is withdrawn, so the slot it held goes to the channel
               that actually takes orders. */
            <a
              className="ordi-nav__buy"
              href={SHOPEE_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Shopee
            </a>
          )}
        </div>
      </div>
    </header>
  )
}
