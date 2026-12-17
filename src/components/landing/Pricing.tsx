import { Flourish, Rings } from './Ornaments'
import type { CSSProperties } from 'react'

export function Pricing() {
  const toStudio = (e: React.MouseEvent) => {
    e.preventDefault()
    const el = document.getElementById('studio')
    if (!el) return
    const y = el.getBoundingClientRect().top + window.scrollY - 72
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
  }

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
          <p className="text-[15px] text-warm-stone leading-relaxed">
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
              <span className="inline-block font-mono text-[11px] uppercase tracking-widest px-2 py-0.5 rounded mb-2 text-warm-stone">
                BUDGET MINIM
              </span>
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
              href="#studio"
              onClick={toStudio}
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
                <Rings className="w-10 h-10 text-terracotta/85 -mt-1" />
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
                <span>Amplop digital 0% potongan &amp; aktif 1 tahun</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-terracotta">—</span>
                <span>Masa aktif 3 bulan</span>
              </li>
            </ul>
            <a
              href="#studio"
              onClick={toStudio}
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
              <span className="inline-block font-mono text-[11px] uppercase tracking-widest px-2 py-0.5 rounded mb-2 text-warm-stone">
                SESUAI KEBUTUHAN
              </span>
              <h3 className="font-serif text-3xl font-medium text-deep-charcoal mb-2">
                Custom
              </h3>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-2xl font-medium text-deep-charcoal tabular-nums">
                  Rp 499.000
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
                  <strong>Ruang Foto 10 GB</strong>
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-terracotta">—</span>
                <span>Impor foto langsung ke Google Drive</span>
              </li>
            </ul>
            <a
              href="#studio"
              onClick={toStudio}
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
