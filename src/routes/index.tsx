import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { BrandPreloader } from '#/components/BrandPreloader'
import { ClosingCta } from '#/components/landing/ClosingCta'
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
import { DEFAULT_STUDIO_STATE, THEME_CHIPS } from '#/lib/studio-state'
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

  // Tabur bunga: petals scatter from in-page CTA clicks
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const tones = ['bg-terracotta', 'bg-hairline-strong', 'bg-forest/60']
    const onClick = (e: MouseEvent) => {
      if (e.detail === 0 || !(e.target instanceof Element)) return
      const trigger = e.target.closest(
        'a.taste-btn[href^="#"], button.taste-btn',
      )
      if (!trigger || trigger.hasAttribute('data-no-petal')) return
      for (let i = 0; i < 9; i++) {
        const p = document.createElement('span')
        p.className = `petal-burst ${tones[i % tones.length]}`
        p.style.left = `${e.clientX}px`
        p.style.top = `${e.clientY}px`
        p.style.setProperty('--px', `${(Math.random() - 0.5) * 130}px`)
        p.style.setProperty('--py', `${-30 - Math.random() * 70}px`)
        p.style.setProperty('--pr', `${(Math.random() - 0.5) * 260}deg`)
        document.body.appendChild(p)
        p.addEventListener('animationend', () => p.remove(), { once: true })
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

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
              const label =
                THEME_CHIPS.find((chip) => chip.key === theme)?.label ?? theme
              window.dispatchEvent(
                new CustomEvent('twoofus:theme-picked', {
                  detail: { theme, label },
                }),
              )
            }}
          />
          <Features couple={state.couple} dateIso={state.dateIso} slug={slug} />
          <Pricing />
          <Faq />
        </main>
        <ClosingCta />
        <Footer lenisRef={lenisRef} />
      </div>
    </>
  )
}
