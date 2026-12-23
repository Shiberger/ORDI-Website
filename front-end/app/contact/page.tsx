'use client'

import { useApp } from '@/lib/context/AppContext'
import { SHOPEE_STORE_URL } from '@/lib/commerce'
import { INSTAGRAM_URL, TIKTOK_URL } from '@/lib/social'

type Channel = {
  name: string
  handle: string
  href: string
  desc: string
  external: boolean
}

export default function ContactPage() {
  const { lang, t } = useApp()

  const channels: Channel[] = [
    {
      name: 'Instagram',
      handle: '@ordi.bkk',
      href: INSTAGRAM_URL,
      desc: t.contact.channel_ig_desc,
      external: true,
    },
    {
      name: 'TikTok',
      handle: '@ordi.bkk',
      href: TIKTOK_URL,
      desc: t.contact.channel_tiktok_desc,
      external: true,
    },
    {
      name: 'Shopee',
      handle: 'ordi.bkk',
      href: SHOPEE_STORE_URL,
      desc: t.contact.channel_shopee_desc,
      external: true,
    },
    {
      name: 'Email',
      handle: 'outofordinary.official@gmail.com',
      href: 'mailto:outofordinary.official@gmail.com',
      desc: t.contact.channel_email_desc,
      external: false,
    },
  ]

  const [l1, l2] = t.contact.title_lines

  return (
    <main className="ordi-contact">
      <header className="ordi-contact__hero">
        <h1 className="ordi-display-xl">
          {l1} <em>{l2}</em>
        </h1>
        <p className="ordi-contact__lede">{t.contact.lede}</p>
      </header>

      <section className="ordi-contact__channels">
        <ul className="ordi-contact__grid">
          {channels.map((c) => (
            <li key={c.name} className="ordi-contact__card">
              <h2 className="ordi-display-sm">{c.name}</h2>
              <p className="ordi-contact__handle">{c.handle}</p>
              <p className="ordi-contact__desc">{c.desc}</p>
              <a
                href={c.href}
                target={c.external ? '_blank' : undefined}
                rel={c.external ? 'noopener noreferrer' : undefined}
                className="ordi-btn ordi-btn--ghost ordi-btn--full"
              >
                {t.contact.open_label} {c.name}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="ordi-contact__studio">
        <div className="ordi-contact__studio-copy">
          <h2 className="ordi-display-lg">{t.contact.studio_title}</h2>
          <p>{t.contact.studio_body}</p>
          <dl className="ordi-contact__meta">
            <div>
              <dt>{t.contact.studio_hours_label}</dt>
              <dd>{t.contact.studio_hours}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:outofordinary.official@gmail.com">
                  outofordinary.official@gmail.com
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </main>
  )
}
