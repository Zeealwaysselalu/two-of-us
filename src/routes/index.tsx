import { createFileRoute } from '@tanstack/react-router'
import { useCallback, useRef, useState } from 'react'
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
import {
  formatIndonesianDate,
  slugifyCouple,
} from '#/lib/helpers'
import { DEFAULT_STUDIO_STATE } from '#/lib/studio-state'
import type { AppTab, StudioState } from '#/lib/studio-state'
import { INV_THEMES } from '#/lib/themes'
import type { ThemeKey } from '#/lib/themes'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const [state, setState] = useState<StudioState>(DEFAULT_STUDIO_STATE)
  const [activeTab, setActiveTabState] = useState<AppTab>('editor')
  const [replayToken, setReplayToken] = useState(0)
  const progressRef = useRef<(() => void) | null>(null)

  const lenisRef = useLenis({
    onScroll: () => progressRef.current?.(),
  })
  useScrollReveal(true)

  const setActiveTab = useCallback((tab: AppTab, _fromScroll?: boolean) => {
    setActiveTabState(tab)
  }, [])

  const slug = slugifyCouple(state.couple)
  const dateLabel = formatIndonesianDate(state.dateIso)
  const themeLabel = INV_THEMES[state.theme].label

  return (
    <>
      <BrandPreloader lenisRef={lenisRef} replayToken={replayToken} />
      <div id="page-landing" className="min-h-[100dvh] flex flex-col">
        <Navbar
          lenisRef={lenisRef}
          onReplayIntro={() => setReplayToken((n) => n + 1)}
        />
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
          <Studio
            state={state}
            setState={setState}
            lenisRef={lenisRef}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onScrollProgress={progressRef}
          />
          <Templates
            couple={state.couple}
            guest={state.guest}
            dateIso={state.dateIso}
            location={state.location}
            onPickTheme={(theme: ThemeKey) => {
              setState((s) => ({ ...s, theme }))
              setActiveTabState('editor')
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
