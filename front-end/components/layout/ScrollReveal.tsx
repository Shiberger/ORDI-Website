'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useApp } from '@/lib/context/AppContext'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// Site-wide motion defaults. Every tween without an explicit ease/duration
// inherits these, so pacing stays consistent across pages and components.
gsap.defaults({
  ease: 'power3.out',
  duration: 0.6,
})

type Props = { children: ReactNode }

/**
 * Fades each [data-reveal] section up as it enters the viewport.
 *
 * Scrolling itself is native. An earlier version ran ScrollSmoother, which
 * moves the page with a transform: that breaks `position: sticky` (the buy
 * panel on a product page) and `position: fixed`, and adds lag to trackpads.
 */
export function ScrollReveal({ children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const { lang, pendingLang } = useApp()

  // Re-runs on every route change: the layout persists across navigation, so a
  // freshly mounted page needs its own batch — otherwise its [data-reveal]
  // sections keep the initial opacity:0 CSS and never animate in.
  useGSAP(
    () => {
      // Gates the initial-hidden CSS state for [data-reveal] — without it,
      // JS-disabled visitors would see blank sections.
      document.documentElement.classList.add('motion-ready')

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        // The stylesheet shows everything at once for these visitors.
        return
      }

      const batch = ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%',
        once: true,
        onEnter: (els) => {
          // The hidden state lives in CSS, so it is switched off before the
          // tween; otherwise clearing the inline styles would hide them again.
          els.forEach((el) => el.setAttribute('data-revealed', ''))
          gsap.fromTo(
            els,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.08,
              // A leftover transform would trap sticky and fixed descendants.
              clearProps: 'opacity,transform',
            },
          )
        },
      })
      ScrollTrigger.refresh()

      return () => {
        batch.forEach((t) => t.kill())
      }
    },
    { scope: ref, dependencies: [pathname], revertOnUpdate: true },
  )

  // Thai and English set to different heights, so trigger positions move.
  useEffect(() => {
    ScrollTrigger.refresh()
  }, [lang])

  return (
    <div ref={ref} className="ordi-page" aria-busy={pendingLang !== null}>
      {children}
    </div>
  )
}
