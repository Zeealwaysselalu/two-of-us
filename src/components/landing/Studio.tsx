import type { StudioState } from '#/lib/studio-state'
import { StudioWorkspace } from '#/components/studio/StudioWorkspace'
import { Flourish } from './Ornaments'

type Props = {
  state: StudioState
  setState: React.Dispatch<React.SetStateAction<StudioState>>
}

export function Studio({ state, setState }: Props) {
  return (
    <section
      id="studio"
      className="border-b border-hairline bg-soft-linen/45 py-20 lg:py-24 short:py-12 mini:py-8"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="reveal-el max-w-3xl mb-8 lg:mb-10 short:mb-6 mini:mb-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta mb-3 short:mb-2 mini:mb-1.5 mini:text-[10px]">
            01 / STUDIO TWO OF US
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl leading-[1.06] font-normal text-deep-charcoal mb-3 short:text-[2.5rem] short:leading-[1.05] short:mb-2 mini:text-[2rem] mini:leading-[1.04] mini:mb-1.5">
            Susun undangan, kirim WhatsApp, rekap RSVP, hingga cetak QR Album.
          </h2>
          <Flourish className="mt-4 short:mt-3 mini:mt-2 text-terracotta" />
          <p className="text-[15px] text-warm-stone leading-relaxed mt-4 max-w-2xl short:mt-3 short:text-sm mini:mt-2 mini:text-[13px] mini:leading-[1.55]">
            Ubah nama, tanggal, dan tema langsung di jendela editor di bawah
            ini. Untuk mencoba keempat mode ruang kerja, buka halaman simulasi
            studio.
          </p>
        </div>
        <div className="reveal-el">
          <StudioWorkspace
            state={state}
            setState={setState}
            activeTab="editor"
            landing
          />
        </div>
      </div>
    </section>
  )
}
