import type { StudioState } from '#/lib/studio-state'
import { StudioWorkspace } from '#/components/studio/StudioWorkspace'
import { Flourish } from './Ornaments'

type Props = {
  state: StudioState
  setState: React.Dispatch<React.SetStateAction<StudioState>>
}

export function Studio({ state, setState }: Props) {
  return (
    <section id="studio" className="border-b border-hairline bg-soft-linen/45 py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="reveal-el max-w-3xl mb-8 lg:mb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta mb-3">
            01 / STUDIO TWO OF US
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl leading-[1.06] font-normal text-deep-charcoal mb-3">
            Susun undangan, kirim WhatsApp, rekap RSVP, hingga cetak QR Album.
          </h2>
          <Flourish className="mt-4 text-terracotta" />
          <p className="text-[15px] text-warm-stone leading-relaxed mt-4 max-w-2xl">
            Ubah nama, tanggal, dan tema langsung di jendela editor di bawah ini.
            Untuk mencoba keempat mode ruang kerja, buka halaman simulasi studio.
          </p>
        </div>
        <div className="reveal-el">
          <StudioWorkspace state={state} setState={setState} activeTab="editor" landing />
        </div>
      </div>
    </section>
  )
}
