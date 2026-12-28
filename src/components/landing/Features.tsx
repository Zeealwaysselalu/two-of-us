import { AlbumLink } from '#/components/DemoLink'

type Props = {
  couple: string
  dateIso: string
  slug: string
}

export function Features({ couple, dateIso, slug }: Props) {
  return (
    <section
      id="fitur"
      className="bg-soft-linen/55 border-b border-hairline py-20 lg:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="reveal-el max-w-2xl mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta mb-3">
            03 / LAYANAN &amp; FITUR
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl leading-[1.06] font-normal text-deep-charcoal mb-3">
            Semua yang dibutuhkan untuk hari bahagia, dalam satu tautan.
          </h2>
          <p className="text-[15px] text-warm-stone leading-relaxed">
            Dirancang praktis untuk pasangan berbudget hemat—dari kirim undangan
            personal, rekap tamu, hingga mengumpulkan foto bersama.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {/* Kartu 01 — Album Foto QR */}
          <article
            className="taste-card reveal-el relative bg-warm-ivory border border-terracotta/45 rounded-md p-6 lg:p-8 lg:col-span-2 lg:row-span-2 flex flex-col justify-between gap-6 hover:border-terracotta/75"
            style={{ '--rv-d': '0ms' } as React.CSSProperties}
          >
            <span className="absolute top-5 right-5 lg:top-7 lg:right-7 font-mono text-[11px] uppercase tracking-[0.14em] text-terracotta border border-terracotta/45 bg-paper-low rounded-full px-2.5 py-0.5">
              Lengkap
            </span>
            <div>
              <span className="relative flex items-center pl-9 font-mono text-[11px] uppercase tracking-[0.16em] text-terracotta">
                <span
                  aria-hidden="true"
                  className="absolute left-0 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-terracotta/35 bg-terracotta/10 text-terracotta leading-[0]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.25}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <rect x="3.25" y="5.25" width="13.5" height="13.5" rx="2.25" />
                    <circle cx="8" cy="9.75" r="1.25" />
                    <path d="M4.4 16.9 8.6 12.7a1 1 0 0 1 1.42 0l4.6 4.6" />
                    <path d="M18.75 2.9c.26 1.86 1.09 2.69 2.95 2.95-1.86.26-2.69 1.09-2.95 2.95-.26-1.86-1.09-2.69-2.95-2.95 1.86-.26 2.69-1.09 2.95-2.95Z" />
                  </svg>
                </span>
                01 / ALBUM BERSAMA
              </span>
              <h3 className="font-serif text-2xl lg:text-3xl leading-snug font-medium text-deep-charcoal mt-1.5 mb-2">
                Album Foto QR Tamu
              </h3>
              <p className="text-sm text-warm-stone leading-relaxed">
                Tamu cukup memindai QR di lokasi acara untuk foto bareng dan
                mengunggahnya ke satu tautan penyimpanan bersama tanpa instal
                aplikasi.
              </p>
            </div>
            <div className="bg-paper-low border border-hairline rounded p-3.5 min-h-[116px] lg:flex-1 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className="material-symbols-outlined text-base text-deep-charcoal shrink-0"
                    aria-hidden="true"
                  >
                    qr_code_2
                  </span>
                  <span className="text-deep-charcoal truncate">
                    twoofus.id/{slug}/album
                  </span>
                </div>
                <AlbumLink
                  couple={couple}
                  dateIso={dateIso}
                  id="feature-open-album-btn"
                  className="text-terracotta hover:underline underline-offset-4 shrink-0"
                >
                  Simulasi →
                </AlbumLink>
              </div>
              <div className="lg:flex-1 lg:flex lg:items-center">
              <div className="grid grid-cols-[2fr_1fr] grid-rows-2 gap-1.5 w-full lg:h-[280px]">
                <div className="row-span-2 rounded-sm overflow-hidden border border-hairline bg-soft-linen">
                  <img
                    src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=640&q=80"
                    alt="Foto tamu 1"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-sm overflow-hidden border border-hairline bg-soft-linen">
                  <img
                    src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=640&q=80"
                    alt="Foto tamu 2"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-sm border border-dashed border-hairline-strong bg-paper-low flex items-center justify-center font-mono text-[10px] text-warm-stone">
                  + Foto
                </div>
              </div>
              </div>
            </div>
          </article>

          {/* Kartu 02 — WhatsApp Personal */}
          <article
            className="taste-card reveal-el bg-paper-low border border-hairline rounded-md p-6 flex flex-col justify-between gap-6"
            style={{ '--rv-d': '60ms' } as React.CSSProperties}
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-terracotta">
                02 / WHATSAPP PERSONAL
              </span>
              <h3 className="font-serif text-2xl leading-snug font-medium text-deep-charcoal mt-1.5 mb-2">
                Kirim Link Nama Tamu
              </h3>
              <p className="text-sm text-warm-stone leading-relaxed">
                Tempel daftar tamu dan kirim pesan pengantar sopan lewat WhatsApp.
                Setiap tautan menyapa tamu secara personal lewat parameter URL.
              </p>
            </div>
            <div className="bg-warm-ivory border border-hairline rounded p-3.5 min-h-[116px] flex flex-col justify-center gap-2.5">
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                <span className="text-deep-charcoal truncate">?to=Ibu+Sinta</span>
                <span className="text-terracotta shrink-0">Siap Kirim</span>
              </div>
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                <span className="text-deep-charcoal truncate">
                  ?to=Budi+Santoso
                </span>
                <span className="text-forest shrink-0">Terkirim ✓</span>
              </div>
            </div>
          </article>

          {/* Kartu 03 — RSVP */}
          <article
            className="taste-card reveal-el bg-paper-low border border-hairline rounded-md p-6 flex flex-col justify-between gap-6"
            style={{ '--rv-d': '120ms' } as React.CSSProperties}
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-terracotta">
                03 / REKAP KEHADIRAN
              </span>
              <h3 className="font-serif text-2xl leading-snug font-medium text-deep-charcoal mt-1.5 mb-2">
                RSVP &amp; Estimasi Kursi
              </h3>
              <p className="text-sm text-warm-stone leading-relaxed">
                Pantau konfirmasi hadir, jumlah pendamping, dan doa restu tamu
                secara langsung untuk memudahkan koordinasi katering dan keluarga.
              </p>
            </div>
            <div className="bg-warm-ivory border border-hairline rounded p-3.5 min-h-[116px] flex flex-col justify-center gap-2.5">
              <p className="font-mono text-sm text-deep-charcoal tabular-nums">
                142 / 172 Tamu
              </p>
              <div className="h-1.5 w-full rounded-full bg-soft-linen overflow-hidden">
                <div
                  className="h-full rounded-full bg-forest"
                  style={{ width: '82%' }}
                />
              </div>
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-warm-stone">
                <span>82% Hadir (248 Kursi)</span>
                <span>11% Berhalangan</span>
              </div>
            </div>
          </article>

          {/* Kartu 04 — Amplop Digital */}
          <article
            className="taste-card reveal-el bg-paper-low border border-hairline rounded-md p-6 flex flex-col justify-between gap-6"
            style={{ '--rv-d': '180ms' } as React.CSSProperties}
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-terracotta">
                04 / TANDA KASIH
              </span>
              <h3 className="font-serif text-2xl leading-snug font-medium text-deep-charcoal mt-1.5 mb-2">
                Amplop Digital 0% Biaya
              </h3>
              <p className="text-sm text-warm-stone leading-relaxed">
                Tampilkan nomor rekening atau QRIS pribadimu dengan tombol salin
                satu ketuk yang aman dibuka di in-app browser WhatsApp.
              </p>
            </div>
            <div className="bg-warm-ivory border border-hairline rounded p-3.5 min-h-[116px] flex flex-col justify-center gap-2">
              <p className="font-mono text-[11px] uppercase tracking-wide text-warm-stone">
                BANK BCA · A.N. NADIA LARASATI
              </p>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-sm text-deep-charcoal tabular-nums">
                  5420 8819 20
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wide text-deep-charcoal bg-paper-low border border-hairline px-2 py-1 rounded">
                  Salin
                </span>
              </div>
            </div>
          </article>

          {/* Kartu 05 — Edit Mandiri */}
          <article
            className="taste-card reveal-el bg-paper-low border border-hairline rounded-md p-6 flex flex-col justify-between gap-6"
            style={{ '--rv-d': '240ms' } as React.CSSProperties}
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-terracotta">
                05 / FLEKSIBEL
              </span>
              <h3 className="font-serif text-2xl leading-snug font-medium text-deep-charcoal mt-1.5 mb-2">
                Ubah Detail Secara Instan
              </h3>
              <p className="text-sm text-warm-stone leading-relaxed">
                Revisi jam acara, lokasi, foto, atau ganti tema kapan saja dari
                Studio. Perubahan langsung tampil tanpa perlu menyebar ulang
                tautan.
              </p>
            </div>
            <div className="bg-warm-ivory border border-hairline rounded p-3.5 min-h-[116px] flex items-center justify-center">
              <div className="flex items-center gap-2 w-full font-mono text-[11px] uppercase tracking-wide text-deep-charcoal">
                <span className="shrink-0 bg-paper-low border border-hairline rounded px-2 py-1">
                  Edit
                </span>
                <span
                  className="flex-1 h-px bg-hairline"
                  aria-hidden="true"
                />
                <span className="shrink-0 bg-paper-low border border-hairline rounded px-2 py-1">
                  Simpan
                </span>
                <span
                  className="flex-1 h-px bg-hairline"
                  aria-hidden="true"
                />
                <span className="shrink-0 bg-paper-low border border-hairline rounded px-2 py-1 text-center leading-tight">
                  Langsung Tayang
                </span>
              </div>
            </div>
          </article>

          {/* Kartu 06 — Peta & Kalender */}
          <article
            className="taste-card reveal-el bg-paper-low border border-hairline rounded-md p-6 flex flex-col justify-between gap-6"
            style={{ '--rv-d': '300ms' } as React.CSSProperties}
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-terracotta">
                06 / NAVIGASI HARI-H
              </span>
              <h3 className="font-serif text-2xl leading-snug font-medium text-deep-charcoal mt-1.5 mb-2">
                Google Maps &amp; Kalender .ics
              </h3>
              <p className="text-sm text-warm-stone leading-relaxed">
                Bantu tamu menemukan lokasi akad dan resepsi tanpa tersesat,
                lengkap dengan tombol simpan jadwal otomatis ke ponsel mereka.
              </p>
            </div>
            <div className="bg-warm-ivory border border-hairline rounded p-3.5 min-h-[116px] flex flex-col justify-center gap-3">
              <p className="font-mono text-xs text-deep-charcoal">
                Plataran Senayan, Jakarta
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wide text-deep-charcoal bg-paper-low border border-hairline rounded px-2.5 py-1">
                  Buka Maps
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wide text-deep-charcoal bg-paper-low border border-hairline rounded px-2.5 py-1">
                  Simpan .ics
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
