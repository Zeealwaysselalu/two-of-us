import { Link } from '@tanstack/react-router'
import { Flourish, Rings } from '#/components/landing/Ornaments'

export function NotFoundPage() {
  return (
    <div id="page-404" className="min-h-[100dvh] bg-warm-ivory flex flex-col">
      {/* Header */}
      <header className="border-b border-hairline">
        <div className="max-w-[1200px] mx-auto w-full px-5 sm:px-8 lg:px-10 h-[72px] flex items-center justify-between gap-4">
          {/* Wordmark kiri */}
          <Link
            to="/"
            className="flex items-center gap-3 py-2 -my-2 font-serif italic text-[1.75rem] leading-none font-medium tracking-tight text-deep-charcoal hover:text-terracotta transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
          >
            Two Of Us
            <span className="hidden sm:inline font-mono not-italic text-[10px] uppercase tracking-[0.18em] text-warm-stone font-normal">
              UNDANGAN DIGITAL
            </span>
          </Link>
          {/* Label kanan */}
          <span className="hidden sm:inline font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-terracotta">
            HALAMAN TIDAK DITEMUKAN
          </span>
        </div>
      </header>

      {/* Main */}
      <main id="not-found" className="flex-1 flex items-center">
        <div className="max-w-[1200px] mx-auto w-full px-5 sm:px-8 lg:px-10 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 lg:items-stretch">
          {/* Kolom kiri */}
          <div className="lg:col-span-6 lg:col-start-1">
            {/* Eyebrow */}
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta mb-4">
              ERROR 404
            </p>

            {/* Angka besar */}
            <p
              aria-hidden="true"
              className="font-serif text-[clamp(6.5rem,18vw,13rem)] leading-[0.82] tracking-[-0.04em] text-deep-charcoal"
            >
              404
            </p>

            {/* H1 */}
            <h1 className="font-serif text-3xl sm:text-[2.6rem] lg:text-[2.75rem] leading-[1.05] font-normal text-deep-charcoal mt-5 mb-4">
              Halaman ini tidak ditemukan.
            </h1>

            {/* Paragraf */}
            <p className="text-[15px] leading-relaxed text-warm-stone max-w-[30rem]">
              Tautan yang kamu buka tidak tersedia. Mungkin salah ketik atau
              sudah berpindah. Periksa kembali alamatnya, atau kembali ke
              beranda untuk melihat studio, koleksi tema, dan paket harga.
            </p>

            {/* CTA baris */}
            <div className="flex flex-wrap items-center gap-3 mt-7">
              <Link
                to="/"
                className="taste-btn inline-flex w-full sm:w-auto items-center justify-center gap-2 min-h-[48px] px-6 text-sm font-medium bg-terracotta text-paper-low rounded hover:bg-terracotta/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta transition-colors"
              >
                Kembali ke Beranda
              </Link>
              <Link
                to="/studio"
                className="taste-btn inline-flex w-full sm:w-auto items-center justify-center gap-2 min-h-[48px] px-5 text-sm font-medium bg-paper-low text-deep-charcoal border border-hairline-strong rounded hover:bg-soft-linen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta transition-colors"
              >
                Coba Studio Gratis
              </Link>
            </div>

            {/* Link teks kecil */}
            <p className="text-sm text-warm-stone mt-4">
              atau lihat{' '}
              <Link
                to="/"
                hash="harga"
                className="underline underline-offset-4 text-terracotta hover:text-deep-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta transition-colors min-h-[44px] inline-flex items-center"
              >
                paket harga →
              </Link>
            </p>
          </div>

          {/* Kolom kanan */}
          <div className="lg:col-span-5 lg:col-start-8 lg:h-full">
            <div className="relative h-full">
              {/* Kartu */}
              <div className="bg-paper-low border border-hairline-strong rounded-md p-6 sm:p-7 flex h-full flex-col">
                {/* Baris atas */}
                <div className="flex items-center justify-between gap-3 pb-4 mb-2 border-b border-hairline">
                  <Rings className="w-8 h-8 text-terracotta" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-warm-stone">
                    MUNGKIN YANG KAMU CARI
                  </span>
                </div>

                {/* Nav */}
                <nav aria-label="Tautan bermanfaat" className="flex flex-1 flex-col">
                  <ul className="flex flex-1 flex-col divide-y divide-hairline">
                    <li className="flex flex-1">
                      <Link
                        to="/"
                        hash="studio"
                        className="group flex flex-1 w-full items-center justify-between gap-4 min-h-[48px] text-sm font-medium text-deep-charcoal hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta transition-colors"
                      >
                        Studio
                        <span
                          aria-hidden="true"
                          className="motion-safe:transition-transform group-hover:translate-x-0.5"
                        >
                          →
                        </span>
                      </Link>
                    </li>
                    <li className="flex flex-1">
                      <Link
                        to="/"
                        hash="tema"
                        className="group flex flex-1 w-full items-center justify-between gap-4 min-h-[48px] text-sm font-medium text-deep-charcoal hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta transition-colors"
                      >
                        Koleksi Tema
                        <span
                          aria-hidden="true"
                          className="motion-safe:transition-transform group-hover:translate-x-0.5"
                        >
                          →
                        </span>
                      </Link>
                    </li>
                    <li className="flex flex-1">
                      <Link
                        to="/"
                        hash="fitur"
                        className="group flex flex-1 w-full items-center justify-between gap-4 min-h-[48px] text-sm font-medium text-deep-charcoal hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta transition-colors"
                      >
                        Album QR & Fitur
                        <span
                          aria-hidden="true"
                          className="motion-safe:transition-transform group-hover:translate-x-0.5"
                        >
                          →
                        </span>
                      </Link>
                    </li>
                    <li className="flex flex-1">
                      <Link
                        to="/"
                        hash="harga"
                        className="group flex flex-1 w-full items-center justify-between gap-4 min-h-[48px] text-sm font-medium text-deep-charcoal hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta transition-colors"
                      >
                        Harga Hemat
                        <span
                          aria-hidden="true"
                          className="motion-safe:transition-transform group-hover:translate-x-0.5"
                        >
                          →
                        </span>
                      </Link>
                    </li>
                    <li className="flex flex-1">
                      <Link
                        to="/"
                        hash="faq"
                        className="group flex flex-1 w-full items-center justify-between gap-4 min-h-[48px] text-sm font-medium text-deep-charcoal hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta transition-colors"
                      >
                        FAQ
                        <span
                          aria-hidden="true"
                          className="motion-safe:transition-transform group-hover:translate-x-0.5"
                        >
                          →
                        </span>
                      </Link>
                    </li>
                  </ul>
                </nav>

                {/* Flourish */}
                <Flourish
                  className="mt-5 text-terracotta/80"
                  widthClass="w-[140px]"
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer meta */}
      <footer className="border-t border-hairline">
        <div className="max-w-[1200px] mx-auto w-full px-5 sm:px-8 lg:px-10 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-warm-stone">
          <span>© 2026 TWO OF US.</span>
          <Link
            to="/"
            className="inline-flex items-center py-3.5 -my-3.5 hover:text-deep-charcoal hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta transition-colors"
          >
            twoofus.id
          </Link>
        </div>
      </footer>
    </div>
  )
}
