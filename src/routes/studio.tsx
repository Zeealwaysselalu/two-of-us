import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { Navbar } from '#/components/landing/Navbar'
import { StudioWorkspace } from '#/components/studio/StudioWorkspace'
import { smoothScrollToY, useLenis } from '#/hooks/useLenis'
import { OG_IMAGE, OG_IMAGE_ALT, SITE_NAME, SITE_URL } from '#/lib/seo'
import {
  APP_TAB_LABEL,
  APP_TAB_ORDER,
  DEFAULT_STUDIO_STATE,
} from '#/lib/studio-state'
import type { AppTab, StudioState } from '#/lib/studio-state'

const STUDIO_TITLE =
  'Studio — Coba Editor, WhatsApp, RSVP & Album QR | Two Of Us'
const STUDIO_DESCRIPTION =
  'Jelajahi ruang kerja undangan digital Two Of Us: editor undangan, pesan WhatsApp, rekap RSVP, dan QR Album tamu dalam satu simulasi.'

export const Route = createFileRoute('/studio')({
  head: () => ({
    meta: [
      { title: STUDIO_TITLE },
      { name: 'description', content: STUDIO_DESCRIPTION },
      { property: 'og:title', content: STUDIO_TITLE },
      { property: 'og:description', content: STUDIO_DESCRIPTION },
      { property: 'og:url', content: `${SITE_URL}/studio` },
      { property: 'og:image', content: OG_IMAGE },
      { property: 'og:image:alt', content: OG_IMAGE_ALT },
      { name: 'twitter:title', content: STUDIO_TITLE },
      { name: 'twitter:description', content: STUDIO_DESCRIPTION },
      { name: 'twitter:image', content: OG_IMAGE },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/studio` }],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: STUDIO_TITLE,
          description: STUDIO_DESCRIPTION,
          url: `${SITE_URL}/studio`,
          isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
        }),
      },
    ],
  }),
  component: StudioPage,
})

function StudioPage() {
  const [tab, setTab] = useState<AppTab>('editor')
  const [state, setState] = useState<StudioState>(DEFAULT_STUDIO_STATE)
  const lenisRef = useLenis()

  const goTab = (next: AppTab) => {
    setTab(next)
    smoothScrollToY(lenisRef.current, 0)
  }

  return (
    <div
      id="page-studio"
      className="min-h-[100dvh] bg-warm-ivory flex flex-col"
    >
      <Navbar pageLinks lenisRef={lenisRef} />
      <main className="flex-1 py-10 lg:py-14">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl mb-6 lg:mb-8">
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] tracking-wide text-warm-stone">
                <li>
                  <Link
                    to="/"
                    className="text-terracotta hover:underline underline-offset-4"
                  >
                    Beranda
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    to="/"
                    hash="studio"
                    className="text-terracotta hover:underline underline-offset-4"
                  >
                    Studio
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-deep-charcoal">
                  {APP_TAB_LABEL[tab]}
                </li>
              </ol>
            </nav>
            <h1 className="font-serif text-3xl sm:text-5xl leading-[1.06] font-normal text-deep-charcoal mb-3">
              Simulasi ruang kerja Two Of Us.
            </h1>
            <p className="text-[15px] text-warm-stone leading-relaxed max-w-2xl">
              Pilih mode di bawah, atau ikuti urutannya dari Editor sampai QR
              Album. Semua perubahan di editor langsung tampil di pratinjau HP.
            </p>
          </div>

          <nav
            aria-label="Mode simulasi"
            className="mb-5 lg:mb-7 grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded-lg border border-hairline bg-soft-linen/60"
          >
            {APP_TAB_ORDER.map((key, i) => {
              const on = key === tab
              return (
                <button
                  key={key}
                  type="button"
                  data-mode={key}
                  aria-pressed={on}
                  onClick={() => goTab(key)}
                  className={`min-h-[52px] px-3 py-2 rounded-md flex flex-col items-start justify-center gap-0.5 transition-colors ${
                    on ? 'bg-deep-charcoal' : 'hover:bg-warm-ivory'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] tracking-widest tabular-nums ${
                      on ? 'text-warm-ivory/70' : 'text-terracotta'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`font-serif text-base leading-tight ${
                      on ? 'text-warm-ivory' : 'text-deep-charcoal'
                    }`}
                  >
                    {APP_TAB_LABEL[key]}
                  </span>
                </button>
              )
            })}
          </nav>

          <StudioWorkspace
            state={state}
            setState={setState}
            activeTab={tab}
            onTabChange={goTab}
          />
        </div>
      </main>
    </div>
  )
}
