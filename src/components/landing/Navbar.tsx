import { useState } from 'react'
import type Lenis from 'lenis'
import { smoothScrollToY } from '#/hooks/useLenis'

type Props = {
  lenisRef: React.RefObject<Lenis | null>
  onReplayIntro: () => void
}

function scrollToId(lenis: Lenis | null, id: string) {
  const target = document.getElementById(id)
  if (!target) return
  const y = target.getBoundingClientRect().top + window.scrollY - 72
  smoothScrollToY(lenis, Math.max(0, y))
}

export function Navbar({ lenisRef, onReplayIntro }: Props) {
  const [drawerOpen, setDrawerOpen] = useState(false)

  const anchor = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setDrawerOpen(false)
    scrollToId(lenisRef.current, id)
  }

  return (
    <header className="sticky top-0 z-40 bg-warm-ivory/94 backdrop-blur-md border-b border-hairline">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 h-[72px] flex items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-baseline gap-2 group"
          onClick={anchor('top')}
        >
          <span className="font-serif italic text-[1.75rem] leading-none font-medium tracking-tight text-deep-charcoal group-hover:text-terracotta transition-colors">
            Two Of Us
          </span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-warm-stone"
        >
          <a href="#studio" className="nav-link hover:text-deep-charcoal transition-colors py-2" onClick={anchor('studio')}>Studio</a>
          <a href="#tema" className="nav-link hover:text-deep-charcoal transition-colors py-2" onClick={anchor('tema')}>Koleksi Tema</a>
          <a href="#fitur" className="nav-link hover:text-deep-charcoal transition-colors py-2" onClick={anchor('fitur')}>Album QR &amp; Fitur</a>
          <a href="#harga" className="nav-link hover:text-deep-charcoal transition-colors py-2" onClick={anchor('harga')}>Harga Hemat</a>
          <a href="#faq" className="nav-link hover:text-deep-charcoal transition-colors py-2" onClick={anchor('faq')}>FAQ</a>
        </nav>

        <div className="hidden sm:flex items-center gap-2">
          <button
            id="nav-replay-intro"
            type="button"
            className="taste-btn min-h-[40px] px-3 text-xs font-medium text-warm-stone hover:text-deep-charcoal hover:bg-soft-linen rounded"
            onClick={onReplayIntro}
          >
            Putar Intro
          </button>
          <a
            href="#studio"
            className="taste-btn inline-flex items-center min-h-[40px] px-4 text-xs font-medium bg-deep-charcoal text-warm-ivory rounded hover:bg-terracotta"
            onClick={anchor('studio')}
          >
            Buat Undangan
          </a>
        </div>

        <button
          id="mobile-menu-toggle"
          type="button"
          aria-label="Buka menu navigasi"
          aria-expanded={drawerOpen}
          className="sm:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-hairline rounded text-deep-charcoal hover:bg-soft-linen"
          onClick={() => setDrawerOpen((v) => !v)}
        >
          <span className="material-symbols-outlined text-xl" aria-hidden="true">
            menu
          </span>
        </button>
      </div>

      <div
        id="mobile-drawer"
        className={`${drawerOpen ? 'anim-fade ' : 'hidden '}sm:hidden border-t border-hairline bg-paper-low px-5 py-4 space-y-1 text-sm`}
      >
        <a href="#studio" className="flex items-center min-h-[44px] text-warm-stone hover:text-deep-charcoal border-b border-hairline" onClick={anchor('studio')}>Studio</a>
        <a href="#tema" className="flex items-center min-h-[44px] text-warm-stone hover:text-deep-charcoal border-b border-hairline" onClick={anchor('tema')}>Koleksi Tema</a>
        <a href="#fitur" className="flex items-center min-h-[44px] text-warm-stone hover:text-deep-charcoal border-b border-hairline" onClick={anchor('fitur')}>Album QR &amp; Fitur</a>
        <a href="#harga" className="flex items-center min-h-[44px] text-warm-stone hover:text-deep-charcoal border-b border-hairline" onClick={anchor('harga')}>Harga Hemat</a>
        <a href="#faq" className="flex items-center min-h-[44px] text-warm-stone hover:text-deep-charcoal" onClick={anchor('faq')}>FAQ</a>
        <button
          id="mobile-replay-intro"
          type="button"
          className="mt-2 w-full min-h-[40px] text-xs font-medium border border-hairline rounded bg-paper-low text-warm-stone"
          onClick={() => {
            setDrawerOpen(false)
            onReplayIntro()
          }}
        >
          Putar Ulang Intro
        </button>
      </div>
    </header>
  )
}
