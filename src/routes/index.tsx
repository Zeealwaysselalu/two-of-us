import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { BrandPreloader } from '#/components/BrandPreloader'
import { Faq } from '#/components/landing/Faq'
import { Features } from '#/components/landing/Features'
import { Footer } from '#/components/landing/Footer'
import { Hero } from '#/components/landing/Hero'
import { Navbar } from '#/components/landing/Navbar'
import { Pricing } from '#/components/landing/Pricing'
import { Studio } from '#/components/landing/Studio'
import { Templates } from '#/components/landing/Templates'
import { useLenis } from '#/hooks/useLenis'
import { useScrollReveal } from '#/hooks/useScrollReveal'
import { formatIndonesianDate, slugifyCouple } from '#/lib/helpers'
import { DEFAULT_STUDIO_STATE } from '#/lib/studio-state'
import type { StudioState } from '#/lib/studio-state'
import { SITE_NAME, SITE_URL } from '#/lib/seo'
import { INV_THEMES } from '#/lib/themes'
import type { ThemeKey } from '#/lib/themes'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [{ property: 'og:url', content: `${SITE_URL}/` }],
    links: [
      { rel: 'canonical', href: `${SITE_URL}/` },
      { rel: 'alternate', hrefLang: 'id', href: `${SITE_URL}/` },
      { rel: 'alternate', hrefLang: 'x-default', href: `${SITE_URL}/` },
    ],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          inLanguage: 'id-ID',
          description:
            'Website undangan pernikahan digital hemat dengan Album Foto QR bersama, mulai Rp 49.000 sekali bayar.',
        }),
      },
    ],
  }),
  component: Home,
})

function Home() {
  const [state, setState] = useState<StudioState>(DEFAULT_STUDIO_STATE)

  const lenisRef = useLenis()
  useScrollReveal(true)

  const slug = slugifyCouple(state.couple)
  const dateLabel = formatIndonesianDate(state.dateIso)
  const themeLabel = INV_THEMES[state.theme].label

  return (
    <>
      <BrandPreloader lenisRef={lenisRef} />
      <div id="page-landing" className="min-h-[100dvh] flex flex-col">
        <Navbar lenisRef={lenisRef} />
        <main id="top" className="flex-1">
          <Hero
            couple={state.couple}
            dateLabel={dateLabel}
            themeLabel={themeLabel}
            slug={slug}
            theme={state.theme}
            guest={state.guest}
            dateIso={state.dateIso}
            location={state.location}
            lenisRef={lenisRef}
          />
          <Studio state={state} setState={setState} />
          <Templates
            couple={state.couple}
            guest={state.guest}
            dateIso={state.dateIso}
            location={state.location}
            onPickTheme={(theme: ThemeKey) => {
              setState((s) => ({ ...s, theme }))
            }}
          />
          <Features couple={state.couple} dateIso={state.dateIso} slug={slug} />
          <Pricing />
          <Faq />
        </main>
        <Footer />
      </div>
    </>
  )
}
