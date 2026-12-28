export function ClosingCta() {
  return (
    <section className="border-b border-hairline py-16 lg:py-20 bg-warm-ivory">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-col items-center text-center gap-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta">
          MULAI SEKARANG
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl leading-[1.1] font-normal text-deep-charcoal max-w-lg">
          Siap bikin undangan dalam 5 menit?
        </h2>
        <p className="text-sm text-warm-stone max-w-md leading-relaxed">
          Pilih tema, isi detail acara, lalu sebar tautan personal ke tamu lewat
          WhatsApp — tanpa instal aplikasi, mulai dari Rp 49.000 sekali bayar.
        </p>
        <a
          href="/studio"
          className="taste-btn inline-flex items-center justify-center min-h-[48px] px-7 text-sm font-medium bg-terracotta text-paper-low rounded hover:bg-terracotta-dark"
        >
          Buat Undangan
        </a>
      </div>
    </section>
  )
}
