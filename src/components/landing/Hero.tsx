import type Lenis from 'lenis'
import { AlbumLink, DemoLink } from '#/components/DemoLink'
import { ArchFrame, CornerFlourish, Flourish } from './Ornaments'
import { smoothScrollToY } from '#/hooks/useLenis'

type Props = {
  couple: string
  dateLabel: string
  themeLabel: string
  slug: string
  theme: string
  guest: string
  dateIso: string
  location: string
  lenisRef: React.RefObject<Lenis | null>
}

export function Hero({
  couple,
  dateLabel,
  themeLabel,
  slug,
  theme,
  guest,
  dateIso,
  location,
  lenisRef,
}: Props) {
  const toStudio = (e: React.MouseEvent) => {
    e.preventDefault()
    const el = document.getElementById('studio')
    if (!el) return
    const y = el.getBoundingClientRect().top + window.scrollY - 72
    smoothScrollToY(lenisRef.current, Math.max(0, y))
  }

  const toFaq = (e: React.MouseEvent) => {
    e.preventDefault()
    const el = document.getElementById('faq')
    if (!el) return
    const y = el.getBoundingClientRect().top + window.scrollY - 72
    smoothScrollToY(lenisRef.current, Math.max(0, y))
  }

  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty(
      '--ty',
      String(((e.clientX - r.left) / r.width - 0.5) * -2),
    )
    e.currentTarget.style.setProperty(
      '--tx',
      String(((e.clientY - r.top) / r.height - 0.5) * -2),
    )
  }
  const untilt = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.removeProperty('--tx')
    e.currentTarget.style.removeProperty('--ty')
  }

  return (
    <section className="min-h-[calc(100dvh-72px)] border-b border-hairline flex items-center py-12 lg:py-16">
      <div className="max-w-[1200px] mx-auto w-full px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <div
            className="hero-rise inline-flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-terracotta mb-5"
            style={{ '--d': '40ms' } as React.CSSProperties}
          >
            <span>UNDANGAN DIGITAL RAMAH BUDGET</span>
            <span className="text-warm-stone" aria-hidden="true">
              /
            </span>
            <span className="text-warm-stone">
              MULAI RP 49.000 SEKALI BAYAR
            </span>
          </div>

          <h1
            className="hero-rise font-serif text-[2.65rem] sm:text-6xl lg:text-[4.2rem] leading-[1.03] font-normal tracking-[-0.018em] text-deep-charcoal mb-6"
            style={{ '--d': '110ms' } as React.CSSProperties}
          >
            Undangan pernikahan rapi &amp;{' '}
            <em className="italic text-terracotta">album foto QR</em> tanpa
            menguras budget.
          </h1>

          <p
            className="hero-rise text-base sm:text-[17px] leading-[1.68] text-warm-stone max-w-xl mb-8"
            style={{ '--d': '190ms' } as React.CSSProperties}
          >
            Dirancang khusus untuk pasangan yang ingin tampilan elegan dengan
            biaya hemat. Pilih template siap pakai, sebar link WhatsApp
            personal, lalu biarkan tamu memindai QR di lokasi acara untuk foto
            bareng dan berbagi hasil fotonya di satu tautan{' '}
            <span className="font-mono text-xs sm:text-[13px] text-deep-charcoal bg-soft-linen border border-hairline px-1.5 py-0.5 rounded">
              twoofus.id/{slug}/album
            </span>
            .
          </p>

          <div
            className="hero-rise flex flex-wrap items-center gap-3.5 mb-12"
            style={{ '--d': '260ms' } as React.CSSProperties}
          >
            <a
              href="#studio"
              onClick={toStudio}
              className="taste-btn inline-flex items-center justify-center min-h-[48px] px-6 text-sm font-medium bg-terracotta text-paper-low rounded hover:bg-terracotta-dark"
            >
              Coba Studio Gratis
            </a>
            <DemoLink
              couple={couple}
              theme={theme}
              guest={guest}
              dateIso={dateIso}
              location={location}
              id="hero-demo-btn"
              className="taste-btn inline-flex items-center justify-center gap-2 min-h-[48px] px-5 text-sm font-medium bg-paper-low text-deep-charcoal border border-hairline-strong rounded hover:bg-soft-linen"
            >
              <span>Demo Undangan</span>
              <span aria-hidden="true">→</span>
            </DemoLink>
            <AlbumLink
              couple={couple}
              dateIso={dateIso}
              location={location}
              id="hero-album-btn"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2 text-sm font-medium text-forest hover:underline underline-offset-4"
            >
              <span
                className="material-symbols-outlined text-base"
                aria-hidden="true"
              >
                qr_code_scanner
              </span>
              <span>Simulasi Album QR</span>
            </AlbumLink>
          </div>

          <div
            className="hero-rise grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-hairline"
            style={{ '--d': '330ms' } as React.CSSProperties}
          >
            <div>
              <span className="block font-mono text-sm sm:text-base font-medium text-deep-charcoal tabular-nums">
                Rp 49rb
              </span>
              <span className="block text-xs text-warm-stone mt-0.5">
                Sekali bayar, tanpa langganan bulanan
              </span>
            </div>
            <div>
              <span className="block font-mono text-sm sm:text-base font-medium text-deep-charcoal tabular-nums">
                5 mnt
              </span>
              <span className="block text-xs text-warm-stone mt-0.5">
                Siap bikin undangan, tanpa aplikasi
              </span>
            </div>
            <div>
              <span className="block font-mono text-sm sm:text-base font-medium text-deep-charcoal tabular-nums">
                0%
              </span>
              <span className="block text-xs text-warm-stone mt-0.5">
                Potongan amplop digital, langsung ke rekeningmu
              </span>
            </div>
          </div>

          <p
            className="hero-rise mt-4 text-xs sm:text-[13px] leading-relaxed text-warm-stone max-w-xl"
            style={{ '--d': '380ms' } as React.CSSProperties}
          >
            <span className="font-medium text-deep-charcoal">
              Transparan dari awal.
            </span>{' '}
            Harga, masa aktif, dan fitur dijelaskan terbuka — tanpa biaya
            tersembunyi.{' '}
            <a
              href="#faq"
              onClick={toFaq}
              className="font-medium text-deep-charcoal underline decoration-hairline-strong underline-offset-2 hover:text-terracotta hover:decoration-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
            >
              Baca FAQ
            </a>
          </p>
        </div>

        <div className="lg:col-span-5">
          <div
            className="hero-rise hero-stage relative max-w-md mx-auto lg:ml-auto"
            style={{ '--d': '220ms' } as React.CSSProperties}
            onPointerMove={tilt}
            onPointerLeave={untilt}
          >
            <CornerFlourish
              className="orn-hero pointer-events-none absolute -top-4 -left-4 w-11 h-11 sm:-top-10 sm:-left-10 sm:w-16 sm:h-16 text-terracotta/80"
              style={{ '--d': '480ms' } as React.CSSProperties}
            />
            <CornerFlourish
              className="orn-hero pointer-events-none absolute -bottom-4 -right-4 w-11 h-11 sm:-bottom-10 sm:-right-10 sm:w-16 sm:h-16 rotate-180 text-terracotta"
              style={{ '--d': '620ms' } as React.CSSProperties}
            />
            <div className="hero-photo relative aspect-[4/5] w-full rounded-md overflow-hidden border border-hairline bg-soft-linen">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85"
                alt="Suasana pernikahan intim bernuansa hangat"
                className="w-full h-full object-cover"
              />
            </div>
            <ArchFrame
              className="orn-hero pointer-events-none absolute -inset-x-4 -top-5 -bottom-5 text-terracotta/80"
              style={{ '--d': '300ms' } as React.CSSProperties}
            />

            <div className="hero-card-float relative sm:absolute sm:-left-8 sm:-bottom-6 mt-4 sm:mt-0 sm:w-[300px] bg-paper-low border border-hairline-strong rounded-md p-5 shadow-[0_22px_50px_-24px_rgba(28,26,23,0.28)]">
              <Flourish
                widthClass="w-[128px]"
                className="orn-hero mx-auto mb-3 text-terracotta"
                style={{ '--d': '700ms' } as React.CSSProperties}
              />
              <div className="flex items-center justify-between font-mono text-[11px] text-warm-stone pb-3 mb-3 border-b border-hairline">
                <span id="hero-card-theme-tag">{themeLabel}</span>
                <span className="text-forest">AKTIF</span>
              </div>
              <div className="text-center py-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta mb-1">
                  THE WEDDING OF
                </p>
                <p
                  id="hero-card-couple"
                  className="font-script text-[2.4rem] leading-tight text-deep-charcoal"
                >
                  {couple}
                </p>
                <p
                  id="hero-card-date"
                  className="font-mono text-[11px] text-warm-stone mt-1"
                >
                  {dateLabel}
                </p>
              </div>
              <div className="mt-3 pt-3 border-t border-hairline flex items-center justify-between gap-2">
                <span
                  id="hero-card-url"
                  className="font-mono text-[11px] text-deep-charcoal truncate"
                >
                  twoofus.id/{slug}
                </span>
                <DemoLink
                  couple={couple}
                  theme={theme}
                  guest={guest}
                  dateIso={dateIso}
                  location={location}
                  id="hero-pill-demo"
                  className="font-mono text-[11px] text-terracotta hover:underline underline-offset-4 shrink-0"
                >
                  Buka →
                </DemoLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
