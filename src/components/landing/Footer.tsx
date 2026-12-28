import { useEffect, useRef, useState } from 'react'
import type Lenis from 'lenis'
import { smoothScrollToY } from '#/hooks/useLenis'
import { Rings } from './Ornaments'

const NEWSLETTER_KEY = 'twoofus-newsletter'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type LegalKey = 'terms' | 'privacy'

const LEGAL: Record<LegalKey, { title: string; body: string[] }> = {
  terms: {
    title: 'Syarat & Ketentuan',
    body: [
      'Two Of Us adalah layanan undangan pernikahan digital dengan pembayaran sekali di muka. Harga, masa aktif, dan fitur setiap paket mengikuti keterangan pada bagian Harga di halaman utama.',
      'Selama masa aktif, kamu dapat mengubah detail acara, foto, dan tema kapan saja; tautan yang sudah dibagikan akan menampilkan versi terbaru. Amplop digital diteruskan langsung ke rekening atau QRIS yang kamu cantumkan tanpa potongan biaya.',
      'Dengan memakai layanan ini, kamu setuju untuk hanya mengunggah konten milikmu sendiri dan tidak menyalahgunakan tautan undangan.',
    ],
  },
  privacy: {
    title: 'Kebijakan Privasi',
    body: [
      'Data yang kamu isi di Studio — nama pasangan, jadwal acara, nama tamu, RSVP, dan foto — hanya dipakai untuk menampilkan undangan dan album pada tautanmu.',
      'Email yang kamu daftarkan pada formulir kabar koleksi baru di prototipe ini disimpan di penyimpanan lokal browser (localStorage), tidak dikirim ke server. Hapus lewat tombol "Ganti email" atau bersihkan data situs di browser.',
      'Tamu yang membuka tautan hanya melihat konten yang kamu bagikan. Kamu dapat berhenti memakai layanan kapan saja dan menghapus data dengan membersihkan data situs di browser.',
    ],
  },
}

const LINK =
  'relative w-fit after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-[400ms] hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta'

export function Footer({
  lenisRef,
}: {
  lenisRef?: React.RefObject<Lenis | null>
}) {
  const [email, setEmail] = useState('')
  const [newsletter, setNewsletter] = useState<'idle' | 'error' | 'done'>(
    'idle',
  )
  const [legal, setLegal] = useState<LegalKey | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const photoTrackRef = useRef<HTMLDivElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = photoTrackRef.current
    const photo = photoRef.current
    if (!track || !photo) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    const update = () => {
      raf = 0
      // footer covers the sticky navbar, so the full viewport is available
      const full = window.innerHeight
      const base = Math.min(full, Math.max(280, full * 0.84))
      if (reduce.matches) {
        track.style.height = ''
        photo.style.height = `${base}px`
        return
      }
      // last ~8% of the page triggers full screen; runway keeps it pinned there
      const slack = Math.max(8, Math.round(full * 0.08))
      track.style.height = `${full + slack}px`
      const gap =
        document.documentElement.scrollHeight -
        window.scrollY -
        window.innerHeight
      photo.style.height = `${gap <= slack ? full : base}px`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem(NEWSLETTER_KEY)
    if (saved) {
      setEmail(saved)
      setNewsletter('done')
    }
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (legal && !dialog.open) dialog.showModal()
    if (!legal && dialog.open) dialog.close()
  }, [legal])

  const jump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    const y = el.getBoundingClientRect().top + window.scrollY - 72
    smoothScrollToY(lenisRef?.current ?? null, Math.max(0, y))
  }

  const scrollToTop = () => smoothScrollToY(lenisRef?.current ?? null, 0)

  const submitNewsletter = (e: React.FormEvent) => {
    e.preventDefault()
    const value = email.trim()
    if (!EMAIL_RE.test(value)) {
      setNewsletter('error')
      return
    }
    localStorage.setItem(NEWSLETTER_KEY, value)
    setEmail(value)
    setNewsletter('done')
  }

  const resetNewsletter = () => {
    localStorage.removeItem(NEWSLETTER_KEY)
    setEmail('')
    setNewsletter('idle')
  }

  return (
    <footer className="bg-warm-ivory text-deep-charcoal">
      <div className="relative z-[100] bg-warm-ivory px-4 pt-[2.875rem] lg:px-6 lg:pt-[5.5rem]">
        {/* Pita atas: brand + form email + 3 kolom link */}
        <div className="flex flex-col border-hairline pb-10 lg:min-h-[60vh] lg:flex-row lg:border-y lg:border-hairline lg:py-4">
          <div className="flex w-full flex-col gap-5 border-hairline pb-10 lg:w-1/4 lg:border-r lg:border-hairline lg:pr-4 lg:pt-2 lg:pb-0">
            <div className="flex items-center gap-3">
              <Rings className="w-8 h-8 text-terracotta" />
              <span className="font-serif italic text-[1.75rem] leading-none font-medium tracking-tight">
                Two Of Us
              </span>
            </div>
            <h3 className="max-w-[15rem] font-serif text-[1.5rem] leading-[1.1] lg:max-w-[min(18.9375rem,20.042vw)] lg:text-[2.227rem]">
              Rayakan momen kalian dengan tenang.
            </h3>
            <p className="mt-auto text-xs font-medium text-warm-stone">
              Undangan digital · Album foto QR
            </p>
          </div>

          <div className="flex w-full flex-col gap-10 border-t border-hairline pt-4 lg:w-3/4 lg:flex-row lg:justify-between lg:gap-[1.875rem] lg:border-t-0 lg:pl-4 lg:pt-0">
            {/* Form kabar koleksi */}
            <div className="w-full max-w-[19.75rem] lg:max-w-[19.944vw]">
              <h4 className="mb-6 text-[13px] font-medium text-terracotta">
                Dapat kabar koleksi baru
              </h4>
              {newsletter === 'done' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="border border-hairline-strong px-3 py-3"
                >
                  <p className="text-[13px] font-medium text-terracotta">
                    Tersimpan di perangkat ini.
                  </p>
                  <p className="mt-1 text-xs text-warm-stone break-all">
                    {email}
                  </p>
                  <button
                    type="button"
                    onClick={resetNewsletter}
                    className={`mt-2 text-xs font-medium text-deep-charcoal cursor-pointer ${LINK}`}
                  >
                    Ganti email
                  </button>
                </div>
              ) : (
                <form onSubmit={submitNewsletter} noValidate>
                  <div
                    className={`flex h-10 items-center border bg-transparent p-1 pl-0 focus-within:border-deep-charcoal ${newsletter === 'error' ? 'border-terracotta' : 'border-hairline-strong'}`}
                  >
                    <label
                      htmlFor="footer-newsletter-email"
                      className="sr-only"
                    >
                      Email
                    </label>
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="Email kamu"
                      value={email}
                      aria-invalid={newsletter === 'error'}
                      aria-describedby={
                        newsletter === 'error'
                          ? 'footer-newsletter-error'
                          : undefined
                      }
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (newsletter === 'error') setNewsletter('idle')
                      }}
                      className="h-8 flex-1 min-w-0 bg-transparent px-3 py-2 text-[13px] font-medium placeholder:text-warm-stone/70 outline-none"
                    />
                    <button
                      type="submit"
                      className="h-8 shrink-0 border border-deep-charcoal bg-deep-charcoal px-3 py-2 text-xs font-medium leading-none text-warm-ivory cursor-pointer transition-opacity duration-300 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-charcoal"
                    >
                      Daftar
                    </button>
                  </div>
                  {newsletter === 'error' && (
                    <p
                      id="footer-newsletter-error"
                      role="alert"
                      className="mt-2 text-xs text-terracotta"
                    >
                      Masukkan email yang valid, contoh: nama@email.com.
                    </p>
                  )}
                  <p className="mt-2 text-xs text-warm-stone leading-[1.3]">
                    Tanpa spam. Email hanya tersimpan di browser ini.
                  </p>
                </form>
              )}
            </div>

            {/* 3 kolom link */}
            <div className="flex w-full max-w-[32.5rem] flex-col justify-between gap-10 sm:flex-row sm:gap-6">
              <nav aria-label="Jelajahi">
                <h4 className="mb-6 text-[13px] font-medium text-terracotta">
                  Jelajahi
                </h4>
                <ul className="flex flex-col gap-2 text-[13px] font-medium">
                  <li>
                    <button
                      type="button"
                      onClick={scrollToTop}
                      className={`${LINK} cursor-pointer text-left`}
                    >
                      Beranda
                    </button>
                  </li>
                  <li>
                    <a href="/studio" className={LINK}>
                      Studio
                    </a>
                  </li>
                  <li>
                    <a href="#tema" onClick={jump('tema')} className={LINK}>
                      Koleksi Tema
                    </a>
                  </li>
                  <li>
                    <a href="#fitur" onClick={jump('fitur')} className={LINK}>
                      Album QR
                    </a>
                  </li>
                  <li>
                    <a href="#harga" onClick={jump('harga')} className={LINK}>
                      Harga
                    </a>
                  </li>
                </ul>
              </nav>

              <nav aria-label="Bantuan">
                <h4 className="mb-6 text-[13px] font-medium text-terracotta">
                  Bantuan
                </h4>
                <ul className="flex flex-col gap-2 text-[13px] font-medium">
                  <li>
                    <a href="#faq" onClick={jump('faq')} className={LINK}>
                      FAQ
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setLegal('terms')}
                      className={`${LINK} cursor-pointer text-left`}
                    >
                      Syarat &amp; Ketentuan
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setLegal('privacy')}
                      className={`${LINK} cursor-pointer text-left`}
                    >
                      Kebijakan Privasi
                    </button>
                  </li>
                  <li>
                    <details>
                      <summary className="cursor-pointer list-none hover:text-terracotta transition-colors">
                        Kredit Foto <span aria-hidden="true">▾</span>
                      </summary>
                      <p className="mt-2 max-w-[260px] text-xs font-normal normal-case leading-relaxed tracking-normal text-warm-stone">
                        Foto ilustrasi pernikahan bersumber dari Unsplash untuk
                        prototipe; dapat diganti dokumentasi asli saat produksi.
                      </p>
                    </details>
                  </li>
                </ul>
              </nav>

              <div className="max-w-[180px]">
                <h4 className="mb-6 text-[13px] font-medium text-terracotta">
                  Tentang
                </h4>
                <div className="flex flex-col gap-2 text-[13px]">
                  <p className="font-medium">Two Of Us</p>
                  <p className="leading-[1.3] text-warm-stone">
                    Undangan pernikahan digital &amp; album foto QR bersama.
                  </p>
                  <a
                    href="https://twoofus.id"
                    className={`${LINK} font-medium`}
                  >
                    twoofus.id
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pita foto: pinned saat progress scroll */}
      <div
        ref={photoTrackRef}
        className="relative z-[100] flex flex-col justify-end motion-safe:bg-warm-ivory"
      >
        <div className="motion-safe:sticky motion-safe:bottom-0">
          <div
            ref={photoRef}
            className="relative isolate flex w-full min-h-[17.5rem] items-end overflow-clip p-4 motion-safe:transition-[height] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] lg:p-6"
          >
            <img
              aria-hidden="true"
              alt=""
              loading="lazy"
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=80"
              className="absolute top-0 left-0 -z-10 h-[110%] w-[105%] max-w-none scale-110 object-cover object-bottom"
            />
            <div
              className="absolute inset-0 -z-[9] bg-gradient-to-t from-deep-charcoal/75 via-deep-charcoal/45 to-deep-charcoal/30"
              aria-hidden="true"
            />

            <div
              className="pointer-events-none absolute inset-x-0 top-1/2 w-full -translate-y-[55%] overflow-x-clip whitespace-nowrap text-center select-none"
              aria-hidden="true"
            >
              <h2 className="font-serif italic text-warm-ivory text-[21vw] leading-[0.84] tracking-tight font-medium">
                Two Of Us
              </h2>
            </div>

            <div className="relative z-[3] flex w-full flex-wrap items-end justify-between gap-3">
              <p className="text-[11px] font-medium leading-none text-warm-ivory">
                © 2026 TWO OF US.{' '}
                <span className="hidden sm:inline">ALL RIGHTS RESERVED.</span>
              </p>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 py-2.5 -my-2.5 text-xs font-medium text-warm-ivory hover:opacity-75 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-ivory"
              >
                Kembali ke Atas ↑
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dialog legal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="footer-legal-title"
        onClose={() => setLegal(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setLegal(null)
        }}
        className="m-auto w-[min(560px,calc(100vw-2rem))] max-h-[85vh] overflow-y-auto rounded-md border border-hairline-strong bg-warm-ivory p-6 sm:p-8 text-deep-charcoal shadow-xl backdrop:bg-deep-charcoal/60 open:flex flex-col gap-5"
      >
        {legal && (
          <>
            <div className="flex items-start justify-between gap-4">
              <h3
                id="footer-legal-title"
                className="font-serif text-2xl sm:text-3xl leading-tight"
              >
                {LEGAL[legal].title}
              </h3>
              <button
                type="button"
                onClick={() => setLegal(null)}
                aria-label="Tutup"
                className="shrink-0 w-9 h-9 -mt-1 -mr-1 inline-flex items-center justify-center rounded border border-hairline-strong hover:bg-soft-linen cursor-pointer text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
              >
                <span aria-hidden="true">✕</span>
              </button>
            </div>
            {LEGAL[legal].body.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm text-warm-stone leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
            <p className="text-xs font-medium text-warm-stone pt-2 border-t border-hairline">
              Ringkasan untuk prototipe · bukan nasihat hukum
            </p>
          </>
        )}
      </dialog>
    </footer>
  )
}
