'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
  type ReactNode,
} from 'react'
import { useRouter } from 'next/navigation'
import { uiStrings, type UIStrings } from '@/lib/data/ui-strings'
import type { JournalEntry, Lang, Product } from '@/types/product'
import type { CartItem } from '@/types/order'

const CART_KEY = 'ordi.cart.v1'
const WISHLIST_KEY = 'ordi.wishlist.v1'
const LANG_KEY = 'ordi.lang.v1'

/** Matches the page fade in globals.css: the copy swaps while it is hidden. */
const LANG_FADE_MS = 240
/** On a slow connection the language still changes; fresh data lands after. */
const LANG_MAX_WAIT_MS = 2500

type AppContextValue = {
  /** Catalogue fetched server-side in the root layout, shared by every view. */
  products: Product[]
  journal: JournalEntry[]

  cart: CartItem[]
  addToCart: (id: string, size: number) => void
  setQty: (id: string, size: number, qty: number) => void
  removeFromCart: (id: string, size: number) => void
  clearCart: () => void
  cartCount: number
  subtotal: number

  wishlist: string[]
  toggleWishlist: (id: string) => void

  drawerOpen: boolean
  setDrawerOpen: (open: boolean) => void

  menuOpen: boolean
  setMenuOpen: (open: boolean) => void

  lang: Lang
  /** Refetches the page's data, then swaps the copy behind a short fade. */
  setLang: (lang: Lang) => void
  /** The language being switched to, while the refetch is under way. */
  pendingLang: Lang | null
  t: UIStrings
}

const AppContext = createContext<AppContextValue | null>(null)

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function writeStorage(key: string, value: unknown): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // ignore quota / serialization errors
  }
}

type AppProviderProps = {
  children: ReactNode
  products: Product[]
  journal: JournalEntry[]
}

export function AppProvider({ children, products, journal }: AppProviderProps) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<string[]>([])
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [lang, setLangState] = useState<Lang>('en')
  const [hydrated, setHydrated] = useState(false)
  const router = useRouter()
  const [pendingLang, setPendingLang] = useState<Lang | null>(null)
  const [refreshing, startRefresh] = useTransition()
  const switchStarted = useRef(0)

  useEffect(() => {
    setCart(readStorage<CartItem[]>(CART_KEY, []))
    setWishlist(readStorage<string[]>(WISHLIST_KEY, []))
    setLangState(readStorage<Lang>(LANG_KEY, 'en'))
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) writeStorage(CART_KEY, cart)
  }, [cart, hydrated])

  useEffect(() => {
    if (hydrated) writeStorage(WISHLIST_KEY, wishlist)
  }, [wishlist, hydrated])

  useEffect(() => {
    if (!hydrated) return
    writeStorage(LANG_KEY, lang)
    // Screen readers pick a voice from this, and the stylesheet drops letter
    // spacing for Thai.
    document.documentElement.lang = lang
  }, [lang, hydrated])

  const addToCart = useCallback((id: string, size: number) => {
    setCart((prev) => {
      const idx = prev.findIndex((it) => it.id === id && it.size === size)
      if (idx >= 0) {
        const next = [...prev]
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 }
        return next
      }
      return [...prev, { id, size, qty: 1 }]
    })
    setDrawerOpen(true)
  }, [])

  const setQty = useCallback((id: string, size: number, qty: number) => {
    setCart((prev) =>
      prev
        .map((it) => (it.id === id && it.size === size ? { ...it, qty } : it))
        .filter((it) => it.qty > 0)
    )
  }, [])

  const removeFromCart = useCallback((id: string, size: number) => {
    setCart((prev) => prev.filter((it) => !(it.id === id && it.size === size)))
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }, [])

  const setLang = useCallback(
    (next: Lang) => {
      if (next === (pendingLang ?? lang)) return
      switchStarted.current = performance.now()
      setPendingLang(next)
      startRefresh(() => router.refresh())
    },
    [lang, pendingLang, router]
  )

  // Re-armed when the refetch settles, so the swap waits for whichever is
  // later: the fade-out or the data.
  useEffect(() => {
    if (!pendingLang) return
    const elapsed = performance.now() - switchStarted.current
    const target = refreshing ? LANG_MAX_WAIT_MS : LANG_FADE_MS
    document.documentElement.setAttribute('data-lang-switching', '')
    const timer = window.setTimeout(
      () => {
        setLangState(pendingLang)
        setPendingLang(null)
        document.documentElement.removeAttribute('data-lang-switching')
      },
      Math.max(0, target - elapsed)
    )
    return () => window.clearTimeout(timer)
  }, [pendingLang, refreshing])

  const cartCount = useMemo(() => cart.reduce((n, it) => n + it.qty, 0), [cart])

  const subtotal = useMemo(
    () =>
      cart.reduce((sum, it) => {
        const p = products.find((x) => x.id === it.id)
        if (!p) return sum
        const s = p.sizes.find((x) => x.ml === it.size)
        return sum + (s ? s.price * it.qty : 0)
      }, 0),
    [cart, products]
  )

  const t = uiStrings[lang]

  const value: AppContextValue = {
    products,
    journal,
    cart,
    addToCart,
    setQty,
    removeFromCart,
    clearCart,
    cartCount,
    subtotal,
    wishlist,
    toggleWishlist,
    drawerOpen,
    setDrawerOpen,
    menuOpen,
    setMenuOpen,
    lang,
    setLang,
    pendingLang,
    t,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
