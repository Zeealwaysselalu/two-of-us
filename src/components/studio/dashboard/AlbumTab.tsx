import type { Dispatch, SetStateAction } from 'react'
import {
  albumPaperColors,
  albumQrDataUrl,
  compressPhoto,
  downloadAlbumQrSvg,
  getAlbumShortlink,
  uid,
} from '#/lib/studio-dashboard'
import type { AlbumPaper, DashboardState } from '#/lib/studio-dashboard'

type Props = {
  state: DashboardState
  setState: Dispatch<SetStateAction<DashboardState>>
  toast: (msg: string) => void
  onOpenPhoto: (idx: number) => void
}

const PAPERS: Array<{ id: AlbumPaper; label: string; bg: string; fg: string }> =
  [
    { id: 'ivory', label: 'Ivory', bg: '', fg: '' },
    { id: 'botani', label: 'Botani', bg: '#E6ECE5', fg: '#1C2A20' },
    { id: 'arang', label: 'Arang', bg: '#1C1A17', fg: '#F7F4EE' },
  ]

export function AlbumTab({ state, setState, toast, onOpenPhoto }: Props) {
  const patch = (partial: Partial<DashboardState>) =>
    setState((prev) => ({ ...prev, ...partial }))

  const shortlink = getAlbumShortlink(state.slug)
  const paper = albumPaperColors(state.albumPaper)
  const isGrid = state.albumView === 'grid'
  const kb = state.albumPhotos.reduce((a, p) => a + (p.sizeKb || 250), 0)
  const quotaPct = Math.min(100, Math.max(1.5, (kb / 2097152) * 100))

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    for (const file of Array.from(files)) {
      try {
        const res = await compressPhoto(file, 900, 0.78)
        setState((prev) => ({
          ...prev,
          albumPhotos: [
            {
              id: uid('alb'),
              url: res.url,
              guest: 'Tamu QR',
              sizeKb: res.sizeKb,
            },
            ...prev.albumPhotos,
          ],
        }))
      } catch (err) {
        toast(err instanceof Error ? err.message : 'Foto album gagal diproses.')
      }
    }
  }

  return (
    <section
      id="tab-album"
      className="tab-panel is-active divide-y divide-hairline"
    >
      <div className="px-5 sm:px-8 py-6 bg-paper-low/50 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-terracotta">
            BAB 04 / ALBUM BERSAMA
          </p>
          <h1 className="font-serif text-3xl sm:text-[36px] leading-tight text-deep-charcoal mt-0.5">
            Album Foto QR
          </h1>
        </div>
        <span className="font-mono text-[10px] text-deep-charcoal">
          {shortlink}
        </span>
      </div>

      <div className="px-5 sm:px-8 py-4 space-y-2">
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="text-warm-stone uppercase tracking-wider">
            Paket Lengkap · 2 GB / ~300 foto
          </span>
          <span className="text-deep-charcoal tabular-nums">
            {(kb / 1024).toFixed(2)} MB / 2 GB ({state.albumPhotos.length} foto)
          </span>
        </div>
        <div className="w-full h-[3px] bg-hairline overflow-hidden">
          <div
            className="w-full h-full bg-forest origin-left transition-transform duration-300"
            style={{ transform: `scaleX(${quotaPct / 100})` }}
          />
        </div>
      </div>

      <div className="px-5 sm:px-8 py-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-paper-low/40">
        <div className="md:col-span-5 flex justify-center">
          <div
            className="w-full max-w-[220px] border border-hairline-strong p-5 text-center transition-colors"
            style={{ background: paper.bg, color: paper.fg }}
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] opacity-85">
              Album Foto Tamu
            </p>
            <p className="font-script text-[28px] leading-none mt-1.5">
              {state.couple}
            </p>
            <div className="my-3 mx-auto w-[124px] h-[124px] bg-white p-2 border border-hairline flex items-center justify-center">
              <img
                src={albumQrDataUrl(`https://${shortlink}`, 108, '#1C1A17')}
                alt="QR Album"
                className="w-full h-full block"
              />
            </div>
            <p className="text-[9px] opacity-90 leading-snug">
              {state.albumCaption}
            </p>
            <p className="font-mono text-[9px] tracking-wider mt-1.5 opacity-85">
              {shortlink}
            </p>
          </div>
        </div>
        <div className="md:col-span-7 space-y-4">
          <div>
            <h2 className="font-mono text-[10px] tracking-[0.16em] uppercase text-warm-stone">
              Desainer Kartu Meja QR Album
            </h2>
            <p className="text-[11px] text-warm-stone mt-1">
              Tautan album foto bersama — terpisah dari QRIS pembayaran.
            </p>
          </div>
          <div>
            <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone mb-1">
              Caption Kartu Cetak
            </label>
            <input
              type="text"
              value={state.albumCaption}
              onChange={(e) => patch({ albumCaption: e.target.value })}
              className="ed-input text-[12px]"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {PAPERS.map((p) => {
              const active = state.albumPaper === p.id
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => patch({ albumPaper: p.id })}
                  className={`min-h-[40px] lg:min-h-0 px-3 py-1.5 border font-mono text-[10px] transition-[border-color,box-shadow] inline-flex items-center justify-center ${
                    active
                      ? 'border-terracotta ring-2 ring-terracotta'
                      : 'border-hairline hover:border-deep-charcoal'
                  } ${p.id === 'ivory' ? 'bg-warm-ivory text-deep-charcoal' : ''}`}
                  style={
                    p.id === 'ivory'
                      ? undefined
                      : { background: p.bg, color: p.fg }
                  }
                >
                  {p.label}
                </button>
              )
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              downloadAlbumQrSvg(state)
              toast('Kartu QR Album (.svg) diunduh ✓')
            }}
            className="min-h-[40px] lg:min-h-0 px-4 py-2 bg-deep-charcoal hover:bg-terracotta text-paper-low font-mono text-[10px] uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-1.5"
          >
            <span className="ms text-[15px]">download</span>
            <span>Unduh Kartu QR (.svg)</span>
          </button>
        </div>
      </div>

      <div className="px-5 sm:px-8 py-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex border border-hairline-strong">
            <button
              type="button"
              onClick={() => patch({ albumView: 'grid' })}
              className={`min-h-[40px] lg:min-h-0 px-3 py-1 font-mono text-[9px] uppercase transition-colors inline-flex items-center ${
                isGrid
                  ? 'bg-deep-charcoal text-paper-low'
                  : 'bg-paper-low text-warm-stone hover:text-deep-charcoal'
              }`}
            >
              Proof Grid
            </button>
            <button
              type="button"
              onClick={() => patch({ albumView: 'list' })}
              className={`min-h-[40px] lg:min-h-0 px-3 py-1 font-mono text-[9px] uppercase transition-colors inline-flex items-center ${
                !isGrid
                  ? 'bg-deep-charcoal text-paper-low'
                  : 'bg-paper-low text-warm-stone hover:text-deep-charcoal'
              }`}
            >
              Daftar Index
            </button>
          </div>
          <label className="cursor-pointer min-h-[40px] lg:min-h-0 px-3 py-1.5 border border-hairline-strong bg-paper-low hover:border-deep-charcoal font-mono text-[10px] uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors">
            <span className="ms text-[14px]">upload</span>
            <span>Unggah Foto Tamu</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              multiple
              className="hidden"
              onChange={(e) => {
                void handleUpload(e.target.files)
                e.target.value = ''
              }}
            />
          </label>
        </div>

        {isGrid ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {state.albumPhotos.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onOpenPhoto(i)}
                className="group border border-hairline hover:border-deep-charcoal bg-paper-low overflow-hidden text-left transition-colors"
              >
                <img
                  src={p.url}
                  alt={p.guest}
                  className="w-full aspect-square object-cover bg-soft-linen"
                  onError={(e) => {
                    e.currentTarget.style.visibility = 'hidden'
                  }}
                />
                <span className="p-2 font-mono text-[10px] text-warm-stone flex items-center justify-between gap-2">
                  <span className="truncate text-deep-charcoal group-hover:text-terracotta transition-colors">
                    {p.guest}
                  </span>
                  <span className="tabular-nums shrink-0">{p.sizeKb} KB</span>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="divide-y divide-hairline border-t border-b border-hairline">
            {state.albumPhotos.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onOpenPhoto(i)}
                className="w-full py-2.5 px-2 flex items-center justify-between gap-3 text-left hover:bg-paper-low transition-colors"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <img
                    src={p.url}
                    alt=""
                    className="w-9 h-9 object-cover border border-hairline shrink-0"
                  />
                  <span className="text-[12px] truncate">{p.guest}</span>
                </span>
                <span className="font-mono text-[10px] text-warm-stone tabular-nums shrink-0">
                  {p.sizeKb} KB
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
