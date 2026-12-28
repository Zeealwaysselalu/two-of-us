import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import type Lenis from 'lenis'
import { smoothScrollToY } from '#/hooks/useLenis'

const NAV_SECTIONS = ['studio', 'tema', 'fitur', 'harga', 'faq'] as const

const NAV_ITEMS = [
  ['studio', 'Studio'],
  ['tema', 'Koleksi Tema'],
  ['fitur', 'Album QR & Fitur'],
  ['harga', 'Harga Hemat'],
  ['faq', 'FAQ'],
] as const

type Props = {
  lenisRef: React.RefObject<Lenis | null>
  /** On non-landing pages the sections live on `/`, so links navigate there. */
  pageLinks?: boolean
}

function scrollToId(lenis: Lenis | null, id: string) {
  const target = document.getElementById(id)
  if (!target) return
  const y = target.getBoundingClientRect().top + window.scrollY - 72
  smoothScrollToY(lenis, Math.max(0, y))
}

function SectionLink({
  id,
  pageLinks,
  className,
  activeId,
  onAnchor,
  onNav,
  children,
}: {
  id: string
  pageLinks?: boolean
  className: string
  activeId: string
  onAnchor: (id: string) => (e: React.MouseEvent) => void
  onNav?: () => void
  children: React.ReactNode
}) {
  if (pageLinks) {
    return (
      <Link to="/" hash={id} className={className} onClick={onNav}>
        {children}
      </Link>
    )
  }
  return (
    <a
      href={`#${id}`}
      className={className}
      aria-current={activeId === id ? 'location' : undefined}
      onClick={onAnchor(id)}
    >
      {children}
    </a>
  )
}

export function Navbar({ lenisRef, pageLinks }: Props) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const marker = window.scrollY + 72 + 120
      let current = ''
      for (const id of NAV_SECTIONS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top + window.scrollY <= marker) {
          current = id
        }
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      if (atBottom) current = 'faq'
      setActiveId(current)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // On /studio the sections live on the landing page, so "Studio" stays active.
  const currentId = pageLinks ? 'studio' : activeId
  const navClass = (id: string) =>
    `nav-link hover:text-deep-charcoal transition-colors py-2 ${
      currentId === id ? 'is-active text-deep-charcoal' : ''
    }`
  const drawerClass = (id: string, bordered = true) =>
    `flex items-center min-h-[44px] hover:text-deep-charcoal ${
      bordered ? 'border-b border-hairline ' : ''
    }${currentId === id ? 'text-deep-charcoal font-medium' : 'text-warm-stone'}`

  const anchor = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setDrawerOpen(false)
    setActiveId(id)
    scrollToId(lenisRef.current, id)
  }

  const brandClass = 'inline-flex items-baseline gap-2 group'
  const brand = (
    <>
      <span className="font-serif italic text-[1.75rem] leading-none font-medium tracking-tight text-deep-charcoal group-hover:text-terracotta transition-colors">
        Two Of Us
      </span>
    </>
  )

  const ctaClass =
    'taste-btn inline-flex items-center min-h-[40px] px-4 text-xs font-medium bg-deep-charcoal text-warm-ivory rounded hover:bg-terracotta'

  return (
    <header className="sticky top-0 z-40 bg-warm-ivory/94 backdrop-blur-md border-b border-hairline">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 h-[72px] flex items-center justify-between gap-4">
        {pageLinks ? (
          <Link to="/" className={brandClass}>
            {brand}
          </Link>
        ) : (
          <a href="#top" className={brandClass} onClick={anchor('top')}>
            {brand}
          </a>
        )}

        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-warm-stone"
        >
          {NAV_ITEMS.map(([id, label]) => (
            <SectionLink
              key={id}
              id={id}
              pageLinks={pageLinks}
              className={navClass(id)}
              activeId={currentId}
              onAnchor={anchor}
            >
              {label}
            </SectionLink>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-2">
          {pageLinks ? (
            <Link to="/" hash="studio" className={ctaClass}>
              Buat Undangan
            </Link>
          ) : (
            <a href="#studio" className={ctaClass} onClick={anchor('studio')}>
              Buat Undangan
            </a>
          )}
        </div>

        <button
          id="mobile-menu-toggle"
          type="button"
          aria-label="Buka menu navigasi"
          aria-expanded={drawerOpen}
          className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-hairline rounded text-deep-charcoal hover:bg-soft-linen"
          onClick={() => setDrawerOpen((v) => !v)}
        >
          <span
            className="material-symbols-outlined text-xl"
            aria-hidden="true"
          >
            menu
          </span>
        </button>
      </div>

      <div
        id="mobile-drawer"
        className={`${drawerOpen ? 'anim-fade ' : 'hidden '}lg:hidden border-t border-hairline bg-paper-low px-5 py-4 space-y-1 text-sm`}
      >
        {(
          [
            ['studio', 'Studio', true],
            ['tema', 'Koleksi Tema', true],
            ['fitur', 'Album QR & Fitur', true],
            ['harga', 'Harga Hemat', true],
            ['faq', 'FAQ', false],
          ] as const
        ).map(([id, label, bordered]) => (
          <SectionLink
            key={id}
            id={id}
            pageLinks={pageLinks}
            className={drawerClass(id, bordered)}
            activeId={currentId}
            onAnchor={anchor}
            onNav={() => setDrawerOpen(false)}
          >
            {label}
          </SectionLink>
        ))}
        <div className="pt-3">
          {pageLinks ? (
            <Link
              to="/studio"
              className="taste-btn flex items-center justify-center min-h-[46px] px-4 text-sm font-medium bg-deep-charcoal text-warm-ivory rounded hover:bg-terracotta w-full"
              onClick={() => setDrawerOpen(false)}
            >
              Buat Undangan
            </Link>
          ) : (
            <a
              href="/studio"
              className="taste-btn flex items-center justify-center min-h-[46px] px-4 text-sm font-medium bg-deep-charcoal text-warm-ivory rounded hover:bg-terracotta w-full"
              onClick={() => setDrawerOpen(false)}
            >
              Buat Undangan
            </a>
          )}
        </div>
      </div>
    </header>
  )
}
