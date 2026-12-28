import { useState } from 'react'
import { Flourish } from './Ornaments'
import { DemoLink } from '#/components/DemoLink'
import type { ThemeKey } from '#/lib/themes'

type Card = {
  key: ThemeKey
  cats: string[]
  title: string
  meta: string
  blurb: string
  preview: React.ReactNode
}

const CARDS: Card[] = [
  {
    key: 'botani',
    cats: ['botani'],
    title: 'Linen Botani',
    meta: 'GARDEN · INTIMATE',
    blurb:
      'Kertas ivory hangat dengan aksen hijau sage halus dan ilustrasi daun minimalis.',
    preview: (
      <div className="aspect-[4/3] rounded bg-[#F7F4EE] border border-[#DDD6C9] p-5 flex flex-col items-center justify-center text-center">
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#365341] mb-2">
          THE WEDDING OF
        </span>
        <p className="font-script text-4xl text-[#1C1A17]">Nadia &amp; Raka</p>
        <div className="w-8 h-px bg-[#6E7B68] my-2.5" />
        <span className="font-mono text-[9px] text-[#666059]">14 NOVEMBER 2026</span>
      </div>
    ),
  },
  {
    key: 'jawa',
    cats: ['adat'],
    title: 'Kertas Jawa',
    meta: 'ADAT · KLASIK',
    blurb:
      'Nuansa kertas perkamen dan cokelat sogan yang hangat untuk resepsi bernuansa adat.',
    preview: (
      <div className="aspect-[4/3] rounded bg-[#F4EFE4] border-2 border-double border-[#B89F7D] p-5 flex flex-col items-center justify-center text-center">
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#6B4226] mb-2">
          PAWIWAHAN
        </span>
        <p className="font-serif italic text-3xl text-[#2A1E17]">Nadia &amp; Raka</p>
        <span className="font-mono text-[9px] text-[#7A6655] mt-2">
          SABTU LEGI · 14 NOV 2026
        </span>
      </div>
    ),
  },
  {
    key: 'monokrom',
    cats: ['editorial', 'minimalis'],
    title: 'Monokrom Editorial',
    meta: 'MODERN · MINIMALIS',
    blurb:
      'Kontras hitam-putih bergaya majalah cetak dengan tipografi tegas tanpa ornamen berlebih.',
    preview: (
      <div className="aspect-[4/3] rounded bg-[#FAFAFA] border border-[#141414] p-5 flex flex-col justify-between text-left">
        <div className="flex justify-between font-mono text-[9px] text-[#141414]">
          <span>VOL. 01</span>
          <span>JAKARTA</span>
        </div>
        <p className="font-serif text-3xl font-semibold tracking-tight text-[#141414]">
          NADIA &amp; RAKA
        </p>
        <div className="border-t border-[#141414] pt-2 font-mono text-[9px] text-[#525252]">
          14 . 11 . 2026
        </div>
      </div>
    ),
  },
  {
    key: 'klasik',
    cats: ['minimalis', 'editorial'],
    title: 'Surat Klasik',
    meta: 'LETTERPRESS · FORMAL',
    blurb:
      'Tata letak surat formal dengan tipografi serif elegan dan margin lebar seperti undangan cetak.',
    preview: (
      <div className="aspect-[4/3] rounded bg-[#F8F8F6] border border-[#D4D7DC] p-5 flex flex-col items-center justify-center text-center">
        <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-[#24324A] mb-3">
          YOU ARE INVITED
        </span>
        <p className="font-serif text-3xl text-[#1D2533]">Nadia &amp; Raka</p>
        <div className="w-10 h-px bg-[#24324A]/60 my-3" />
        <span className="font-mono text-[9px] text-[#647082]">14 November 2026</span>
      </div>
    ),
  },
  {
    key: 'senja',
    cats: ['botani'],
    title: 'Pesisir Senja',
    meta: 'WARM · COASTAL',
    blurb:
      'Warna terracotta lembut dan cream pesisir untuk resepsi outdoor di sore hari.',
    preview: (
      <div className="aspect-[4/3] rounded bg-[#F8EFE6] border border-[#E2C8B3] p-5 flex flex-col items-center justify-center text-center">
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#A64B2A] mb-2">
          SUNSET BY THE SEA
        </span>
        <p className="font-script text-4xl text-[#3A2218]">Nadia &amp; Raka</p>
        <span className="font-mono text-[9px] text-[#8B5D47] mt-2">14 · 11 · 2026</span>
      </div>
    ),
  },
  {
    key: 'nusantara',
    cats: ['adat', 'editorial'],
    title: 'Nusantara Modern',
    meta: 'DARK · GOLD',
    blurb:
      'Latar gelap dengan aksen emas modern untuk pasangan yang ingin kesan mewah hemat.',
    preview: (
      <div className="aspect-[4/3] rounded bg-[#1B1917] border border-[#3F3933] p-5 flex flex-col items-center justify-center text-center">
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#C69C53] mb-2">
          THE WEDDING OF
        </span>
        <p className="font-script text-4xl text-[#F5EFE6]">Nadia &amp; Raka</p>
        <div className="w-8 h-px bg-[#C69C53] my-2.5" />
        <span className="font-mono text-[9px] text-[#B8AFA3]">14 NOVEMBER 2026</span>
      </div>
    ),
  },
]

const FILTERS = [
  ['all', 'Semua'],
  ['botani', 'Botani'],
  ['adat', 'Adat'],
  ['editorial', 'Editorial'],
  ['minimalis', 'Minimalis'],
] as const

type Props = {
  couple: string
  guest: string
  dateIso: string
  location: string
  onPickTheme: (theme: ThemeKey) => void
}

export function Templates({
  couple,
  guest,
  dateIso,
  location,
  onPickTheme,
}: Props) {
  const [filter, setFilter] = useState<string>('all')

  return (
    <section id="tema" className="border-b border-hairline py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="reveal-el flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta mb-3">
              02 / KOLEKSI TEMA
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.06] font-normal text-deep-charcoal">
              Enam pilihan desain siap pakai.
            </h2>
            <Flourish className="mt-4 text-terracotta" />
          </div>

          <div
            className="flex flex-wrap items-center gap-4 text-sm border-b border-hairline pb-2"
            role="group"
            aria-label="Filter kategori tema"
          >
            {FILTERS.map(([key, label]) => {
              const on = filter === key
              return (
                <button
                  key={key}
                  type="button"
                  data-cat-filter={key}
                  className={`cat-filter-btn min-h-[36px] pb-1 border-b-2 transition-colors ${
                    on
                      ? 'border-terracotta text-deep-charcoal font-bold'
                      : 'border-transparent text-warm-stone hover:text-deep-charcoal'
                  }`}
                  onClick={() => setFilter(key)}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>

        <div key={filter} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CARDS.map((card, idx) => {
            const hidden =
              filter !== 'all' && !card.cats.includes(filter)
            if (hidden) return null
            return (
              <article
                key={card.key}
                data-theme-cat={card.cats.join(' ')}
                className="theme-catalog-card taste-card reveal-el anim-in bg-paper-low border border-hairline rounded-md p-5 flex flex-col justify-between gap-5"
                style={{ animationDelay: `${idx * 35}ms` }}
              >
                {card.preview}
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <h3 className="font-serif text-2xl font-medium text-deep-charcoal">
                      {card.title}
                    </h3>
                    <span className="font-mono text-[11px] text-warm-stone">
                      {card.meta}
                    </span>
                  </div>
                  <p className="text-xs text-warm-stone leading-relaxed mb-4">
                    {card.blurb}
                  </p>
                  <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs font-medium">
                    <DemoLink
                      couple={couple}
                      theme={card.key}
                      guest={guest}
                      dateIso={dateIso}
                      location={location}
                      className="open-theme-demo text-terracotta hover:underline underline-offset-4"
                    >
                      Demo Undangan →
                    </DemoLink>
                    <button
                      type="button"
                      data-pick-theme={card.key}
                      className="pick-theme-studio border border-hairline px-2.5 py-1 rounded text-deep-charcoal hover:border-terracotta hover:text-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                      onClick={() => {
                        onPickTheme(card.key)
                        const el = document.getElementById('studio')
                        if (el) {
                          const y =
                            el.getBoundingClientRect().top + window.scrollY - 72
                          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
                        }
                      }}
                    >
                      Pakai di Studio
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
