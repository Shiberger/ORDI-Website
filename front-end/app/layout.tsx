import type { Metadata, Viewport } from 'next'
import { Baskervville, IBM_Plex_Sans_Thai, Noto_Serif_Thai } from 'next/font/google'
import { AppProvider } from '@/lib/context/AppContext'
import { CHECKOUT_ENABLED } from '@/lib/commerce'
import { getJournal, getProducts } from '@/lib/data/catalog'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { MobileMenu } from '@/components/layout/MobileMenu'
import { ScrollReveal } from '@/components/layout/ScrollReveal'
import './globals.css'

// Baskerville carries the titles on the packaging; Satoshi carries the labels.
const baskerville = Baskervville({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-baskerville',
  display: 'swap',
})

// Neither Latin face draws Thai. These stand in for it, and are only fetched
// once Thai text is on the page.
const notoSerifThai = Noto_Serif_Thai({
  subsets: ['thai'],
  weight: ['300', '400'],
  variable: '--font-serif-thai',
  display: 'swap',
  preload: false,
})
const plexSansThai = IBM_Plex_Sans_Thai({
  subsets: ['thai'],
  weight: ['400', '500'],
  variable: '--font-sans-thai',
  display: 'swap',
  preload: false,
})

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

const TITLE = 'ORDI | Out of Ordinary'
const DESCRIPTION =
  'A gallery of scents. Six eaux de parfum from a small Bangkok studio, each with a painting of its own.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: '%s | ORDI' },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    url: SITE_URL,
    siteName: 'ORDI',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Fetched once on the server and handed to every client view through
  // AppProvider — the cart, drawer and shop grid all need the same catalogue.
  const [products, journal] = await Promise.all([getProducts(), getJournal()])

  return (
    <html
      lang="en"
      className={`${baskerville.variable} ${notoSerifThai.variable} ${plexSansThai.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,401,500,501,700&display=swap"
        />
      </head>
      <body>
        <AppProvider products={products} journal={journal}>
          <Nav />
          <ScrollReveal>
            {children}
            <Footer />
          </ScrollReveal>
          {CHECKOUT_ENABLED && <CartDrawer />}
          <MobileMenu />
        </AppProvider>
      </body>
    </html>
  )
}
