import { Flourish, Rings } from './Ornaments'

export function Footer() {
  const jump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    const y = el.getBoundingClientRect().top + window.scrollY - 72
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
  }

  return (
    <footer className="bg-warm-ivory py-12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-6">
        <div className="flex flex-col items-center gap-2 pb-2">
          <Rings className="w-14 h-14 text-terracotta" />
          <Flourish widthClass="w-[190px]" className="text-terracotta/80" />
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-hairline">
          <div>
            <span className="font-serif italic text-2xl font-medium text-deep-charcoal">
              Two Of Us
            </span>
            <p className="text-xs text-warm-stone mt-1">
              Undangan digital ramah budget &amp; album foto QR bersama.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs text-warm-stone">
            <a href="#studio" className="hover:text-deep-charcoal transition-colors" onClick={jump('studio')}>
              Studio
            </a>
            <a href="#tema" className="hover:text-deep-charcoal transition-colors" onClick={jump('tema')}>
              Koleksi Tema
            </a>
            <a href="#fitur" className="hover:text-deep-charcoal transition-colors" onClick={jump('fitur')}>
              Album QR
            </a>
            <a href="#harga" className="hover:text-deep-charcoal transition-colors" onClick={jump('harga')}>
              Harga
            </a>
            <span className="font-mono text-[11px]">© 2026 Two Of Us</span>
          </div>
        </div>

        <details className="text-[11px] font-mono text-warm-stone">
          <summary className="cursor-pointer hover:text-deep-charcoal list-none inline-flex items-center gap-1.5">
            <span>Kredit Fotografi Editorial</span>
            <span aria-hidden="true">▾</span>
          </summary>
          <p className="mt-2 leading-relaxed">
            Seluruh foto ilustrasi pernikahan bersumber dari Unsplash (lisensi
            gratis pakai untuk prototipe). Foto dapat diganti dengan dokumentasi
            pre-wedding dan foto tamu asli pada versi produksi.
          </p>
        </details>
      </div>
    </footer>
  )
}
