import { Flourish } from './Ornaments'
import type { CSSProperties } from 'react'

export function Pricing() {
  return (
    <section id="harga" className="border-b border-hairline py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="reveal-el max-w-xl mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta mb-3">
            04 / HARGA RAMAH BUDGET
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl leading-[1.06] font-normal text-deep-charcoal mb-3">
            Bayar sekali, hemat untuk pasangan muda.
          </h2>
          <Flourish className="mt-4 text-terracotta" />
          <p className="mt-3 text-[15px] text-warm-stone leading-relaxed">
            Mulai dari harga segelas kopi sampai paket custom dengan album foto
            QR 10 GB dan impor Google Drive. Tidak ada biaya langganan bulanan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <article
            className="taste-card reveal-el bg-paper-low border border-hairline rounded-md p-7 flex flex-col"
            style={{ '--rv-d': '0ms' } as CSSProperties}
          >
            <div className="pb-5 mb-5 border-b border-hairline">
              <div className="flex items-start justify-between gap-3 mb-2">
                <span className="inline-block font-mono text-[11px] uppercase tracking-widest px-2 py-0.5 rounded text-warm-stone">
                  BUDGET MINIM
                </span>
                <svg
                  viewBox="0 0 64 64"
                  fill="none"
                  aria-hidden="true"
                  className="block w-12 h-12 text-terracotta/85 -mt-1.5 shrink-0"
                >
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M25 20a13 13 0 1 0 0 26 13 13 0 0 0 0-26Z"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                  />
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M39 20a13 13 0 1 0 0 26 13 13 0 0 0 0-26Z"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    style={{ '--d': '160ms', '--rv-d': '160ms' } as CSSProperties}
                  />
                </svg>
              </div>
              <h3 className="font-serif text-3xl font-medium text-deep-charcoal mb-2">
                Hemat
              </h3>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-2xl font-medium text-deep-charcoal tabular-nums">
                  Rp 49.000
                </span>
                <span className="font-mono text-[11px] text-warm-stone">
                  Sekali bayar
                </span>
              </div>
            </div>
            <ul className="space-y-2.5 text-sm text-warm-stone flex-1 mb-8">
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-terracotta">—</span>
                <span>Pilihan 3 tema siap pakai (Botani, Jawa, Klasik)</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-terracotta">—</span>
                <span>
                  Tautan rapi{' '}
                  <span className="font-mono text-xs text-deep-charcoal">
                    twoofus.id/pasangan
                  </span>
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-terracotta">—</span>
                <span>Personalisasi nama tamu WhatsApp tak terbatas</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-terracotta">—</span>
                <span>RSVP, buku ucapan, Google Maps &amp; kalender .ics</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-terracotta">—</span>
                <span>Masa aktif 1 bulan</span>
              </li>
            </ul>
            <a
              href="/studio?plan=hemat"
              className="taste-btn mt-auto min-h-[46px] flex items-center justify-center px-4 text-sm font-medium border border-hairline-strong rounded bg-warm-ivory text-deep-charcoal hover:bg-soft-linen"
            >
              Pilih Paket Hemat
            </a>
          </article>

          <article
            className="taste-card reveal-el bg-paper-low border-2 border-terracotta rounded-md p-7 flex flex-col"
            style={{ '--rv-d': '90ms' } as CSSProperties}
          >
            <div className="pb-5 mb-5 border-b border-hairline">
              <div className="flex items-start justify-between gap-3 mb-2">
                <span className="inline-block font-mono text-[11px] uppercase tracking-widest px-2 py-0.5 rounded bg-terracotta/10 text-terracotta">
                  PILIHAN UTAMA
                </span>
                <svg
                  viewBox="0 0 64 64"
                  fill="none"
                  aria-hidden="true"
                  className="block w-12 h-12 text-terracotta/85 -mt-1.5 shrink-0"
                >
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M25 24a13.5 13.5 0 1 0 0 27 13.5 13.5 0 0 0 0-27Z"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                  />
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M39 24a13.5 13.5 0 1 0 0 27 13.5 13.5 0 0 0 0-27Z"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    style={{ '--d': '160ms', '--rv-d': '160ms' } as CSSProperties}
                  />
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M32 4.5 34 9l4.5 2-4.5 2-2 4.5-2-4.5L25.5 11 30 9l2-4.5Z"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ '--d': '320ms', '--rv-d': '320ms' } as CSSProperties}
                  />
                </svg>
              </div>
              <h3 className="font-serif text-3xl font-medium text-deep-charcoal mb-2">
                Lengkap
              </h3>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-2xl font-medium text-deep-charcoal tabular-nums">
                  Rp 99.000
                </span>
                <span className="font-mono text-[11px] text-warm-stone">
                  Sekali bayar
                </span>
              </div>
            </div>
            <ul className="space-y-2.5 text-sm text-deep-charcoal flex-1 mb-8">
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-terracotta">—</span>
                <span>Semua tema editorial, bebas ganti</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-terracotta">—</span>
                <span>
                  Musik latar, galeri pre-wedding &amp; cerita singkat
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-terracotta">—</span>
                <span>Amplop digital 0% potongan (fitur amplop aktif 1 tahun)</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-terracotta">—</span>
                <span>Album Foto QR tamu (ruang foto 2 GB / ~300 foto)</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-terracotta">—</span>
                <span>Masa aktif undangan 3 bulan</span>
              </li>
            </ul>
            <a
              href="/studio?plan=lengkap"
              className="taste-btn mt-auto min-h-[46px] flex items-center justify-center px-4 text-sm font-medium rounded bg-terracotta text-paper-low hover:bg-terracotta-dark"
            >
              Pilih Paket Lengkap
            </a>
          </article>

          <article
            className="taste-card reveal-el bg-paper-low border border-hairline rounded-md p-7 flex flex-col"
            style={{ '--rv-d': '180ms' } as CSSProperties}
          >
            <div className="pb-5 mb-5 border-b border-hairline">
              <div className="flex items-start justify-between gap-3 mb-2">
                <span className="inline-block font-mono text-[11px] uppercase tracking-widest px-2 py-0.5 rounded text-warm-stone">
                  SESUAI KEBUTUHAN
                </span>
                <svg
                  viewBox="0 0 64 64"
                  fill="none"
                  aria-hidden="true"
                  className="block w-12 h-12 text-terracotta/85 -mt-1.5 shrink-0"
                >
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M27 26a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Z"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                  />
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M37 26a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Z"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    style={{ '--d': '120ms', '--rv-d': '120ms' } as CSSProperties}
                  />
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M32 5.5 33.6 10.4 38.5 12l-4.9 1.6L32 18.5l-1.6-4.9L25.5 12l4.9-1.6L32 5.5Z"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinejoin="round"
                    style={{ '--d': '220ms', '--rv-d': '220ms' } as CSSProperties}
                  />
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M29.5 56.5C16.5 54.5 9 45.5 9 34c0-7.5 3-13.5 8-17.5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    style={{ '--d': '280ms', '--rv-d': '280ms' } as CSSProperties}
                  />
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M34.5 56.5C47.5 54.5 55 45.5 55 34c0-7.5-3-13.5-8-17.5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    style={{ '--d': '280ms', '--rv-d': '280ms' } as CSSProperties}
                  />
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M15.5 50c-4.5 1.5-8.5-.5-9.5-4.5 4-1 7.5 1 9.5 4.5Z"
                    stroke="currentColor"
                    strokeWidth="1.15"
                    strokeLinejoin="round"
                    style={{ '--d': '340ms', '--rv-d': '340ms' } as CSSProperties}
                  />
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M9.5 39C5 37.5 3 34 3.5 30c4 1.5 6 5 6 9Z"
                    stroke="currentColor"
                    strokeWidth="1.15"
                    strokeLinejoin="round"
                    style={{ '--d': '380ms', '--rv-d': '380ms' } as CSSProperties}
                  />
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M11.5 25C8 22 7.5 18 9.5 14.5c3.5 2.5 4 6.5 2 10.5Z"
                    stroke="currentColor"
                    strokeWidth="1.15"
                    strokeLinejoin="round"
                    style={{ '--d': '420ms', '--rv-d': '420ms' } as CSSProperties}
                  />
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M17 16.5c-1-3 1-5.5 3.5-6 .5 3-1 5-3.5 6Z"
                    stroke="currentColor"
                    strokeWidth="1.15"
                    strokeLinejoin="round"
                    style={{ '--d': '460ms', '--rv-d': '460ms' } as CSSProperties}
                  />
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M48.5 50c4.5 1.5 8.5-.5 9.5-4.5-4-1-7.5 1-9.5 4.5Z"
                    stroke="currentColor"
                    strokeWidth="1.15"
                    strokeLinejoin="round"
                    style={{ '--d': '340ms', '--rv-d': '340ms' } as CSSProperties}
                  />
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M54.5 39c4.5-1.5 6.5-5 6-9-4 1.5-6 5-6 9Z"
                    stroke="currentColor"
                    strokeWidth="1.15"
                    strokeLinejoin="round"
                    style={{ '--d': '380ms', '--rv-d': '380ms' } as CSSProperties}
                  />
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M52.5 25c3.5-3 4-7 2-10.5-3.5 2.5-4 6.5-2 10.5Z"
                    stroke="currentColor"
                    strokeWidth="1.15"
                    strokeLinejoin="round"
                    style={{ '--d': '420ms', '--rv-d': '420ms' } as CSSProperties}
                  />
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M47 16.5c1-3-1-5.5-3.5-6-.5 3 1 5 3.5 6Z"
                    stroke="currentColor"
                    strokeWidth="1.15"
                    strokeLinejoin="round"
                    style={{ '--d': '460ms', '--rv-d': '460ms' } as CSSProperties}
                  />
                  <path
                    pathLength={1}
                    className="orn-draw"
                    d="M32 53.5 34.5 56.5 32 59.5 29.5 56.5 32 53.5Z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                    style={{ '--d': '500ms', '--rv-d': '500ms' } as CSSProperties}
                  />
                </svg>
              </div>
              <h3 className="font-serif text-3xl font-medium text-deep-charcoal mb-2">
                Custom
              </h3>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-2xl font-medium text-deep-charcoal tabular-nums">
                  Rp 499.000
                </span>
                <span className="font-mono text-[11px] text-warm-stone">
                  Sekali bayar
                </span>
              </div>
            </div>
            <ul className="space-y-2.5 text-sm text-warm-stone flex-1 mb-8">
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-terracotta">—</span>
                <span>Seluruh benefit Paket Lengkap</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-terracotta">—</span>
                <span>Custom tema sesuai kebutuhan</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-terracotta">—</span>
                <span>
                  <strong>Ruang Foto 10 GB</strong> + impor langsung ke Google Drive
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-terracotta">—</span>
                <span>Masa aktif undangan 12 bulan</span>
              </li>
            </ul>
            <a
              href="/studio?plan=custom"
              className="taste-btn mt-auto min-h-[46px] flex items-center justify-center px-4 text-sm font-medium border border-hairline-strong rounded bg-warm-ivory text-deep-charcoal hover:bg-soft-linen"
            >
              Pilih Paket Custom
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
