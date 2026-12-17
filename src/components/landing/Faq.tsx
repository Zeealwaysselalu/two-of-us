import type { CSSProperties } from 'react'
import { Flourish } from './Ornaments'

const ITEMS = [
  {
    q: 'Bagaimana cara kerja Scan QR & Album Foto Bareng tamu?',
    a: (
      <>
        Dari Studio, kamu tinggal mengunduh kartu QR yang sudah otomatis terhubung
        ke link album (misal{' '}
        <span className="font-mono text-xs text-deep-charcoal bg-warm-ivory px-1 rounded">
          twoofus.id/nadia-raka/album
        </span>
        ) lalu mencetaknya untuk ditaruh di meja tamu. Saat hari-H, tamu cukup scan
        QR dari kamera HP, ambil foto bareng atau pilih dari galeri, dan unggah
        tanpa perlu instal aplikasi. Setelah acara, semua tamu bisa membuka tautan
        tersebut untuk melihat dan menyimpan foto-foto sesi nikah.
      </>
    ),
    open: true,
  },
  {
    q: 'Bagaimana cara mengirim undangan personal lewat WhatsApp?',
    a: (
      <>
        Di tab WhatsApp pada Studio, masukkan daftar nama tamu. Sistem otomatis
        menghasilkan teks pengantar sopan beserta tautan personal{' '}
        <span className="font-mono text-xs text-deep-charcoal bg-warm-ivory px-1 rounded">
          ?to=Nama+Tamu
        </span>{' '}
        yang bisa langsung disalin dan dikirim.
      </>
    ),
  },
  {
    q: 'Apakah amplop digital dikenakan potongan biaya?',
    a: (
      <>
        Sama sekali tidak (0%). Nomor rekening bank atau QRIS ditampilkan langsung
        menuju rekening pribadimu tanpa perantara.
      </>
    ),
  },
  {
    q: 'Apakah jadwal atau tema masih bisa diubah setelah tautan dibagikan?',
    a: (
      <>
        Ya, kamu bisa mengubah detail acara, mengganti foto, maupun mengganti tema
        kapan saja. Tautan yang sudah tersebar di WhatsApp akan otomatis
        menampilkan versi terbaru.
      </>
    ),
  },
]

export function Faq() {
  return (
    <section
      id="faq"
      className="bg-soft-linen/45 border-b border-hairline py-20 lg:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="reveal-el lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta mb-3">
            05 / PERTANYAAN UMUM
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl leading-[1.06] font-normal text-deep-charcoal mb-4">
            Semua yang perlu kamu tahu sebelum mulai.
          </h2>
          <Flourish className="mt-4 mb-5 text-terracotta" />
          <p className="text-sm text-warm-stone leading-relaxed">
            Transparan dari awal—tanpa biaya tersembunyi, tanpa aplikasi tambahan
            untuk tamu, dan bisa disunting kapan saja.
          </p>
        </div>

        <div className="reveal-el lg:col-span-7 border-t border-hairline divide-y divide-hairline" style={{ '--rv-d': '120ms' } as CSSProperties}>
          {ITEMS.map((item) => (
            <details key={item.q} className="group py-5" open={item.open}>
              <summary className="flex items-center justify-between gap-4 min-h-[44px] cursor-pointer list-none font-serif text-xl sm:text-2xl text-deep-charcoal">
                <span>{item.q}</span>
                <span className="font-mono text-lg text-terracotta transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="faq-answer pt-3 text-sm text-warm-stone leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
