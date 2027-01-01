import { useEffect, useRef, useState } from 'react'
import { useFocusTrap } from './useFocusTrap'

type Props = {
  sourceUrl: string
  onCancel: () => void
  onApply: (result: {
    dataUrl: string
    origDataUrl: string
    meta: string
  }) => void
}

type CropPreset = 'full' | 'square' | 'portrait'

const MAX_OUT = 960

export function QrisCropModal({ sourceUrl, onCancel, onApply }: Props) {
  const [img, setImg] = useState<HTMLImageElement | null>(null)
  const [top, setTop] = useState(0)
  const [bottom, setBottom] = useState(0)
  const [left, setLeft] = useState(0)
  const [right, setRight] = useState(0)
  const [preset, setPreset] = useState<CropPreset>('full')
  const [dimLabel, setDimLabel] = useState('—')
  const [loadError, setLoadError] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  useFocusTrap(true, dialogRef)

  useEffect(() => {
    setLoadError(false)
    const image = new Image()
    image.onload = () => setImg(image)
    image.onerror = () => setLoadError(true)
    image.src = sourceUrl
    return () => {
      image.onload = null
      image.onerror = null
    }
  }, [sourceUrl])

  useEffect(() => {
    if (!img) return
    const iw = img.width
    const ih = img.height
    const sx = Math.round((left / 100) * iw)
    const sy = Math.round((top / 100) * ih)
    const sw = Math.max(40, Math.round(iw - sx - (right / 100) * iw))
    const sh = Math.max(40, Math.round(ih - sy - (bottom / 100) * ih))
    const scale = Math.min(1, MAX_OUT / Math.max(sw, sh))
    const outW = Math.round(sw * scale)
    const outH = Math.round(sh * scale)
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.width = outW
    canvas.height = outH
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(0, 0, outW, outH)
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH)
    setDimLabel(`Output: ${outW}×${outH} px (tajam)`)
  }, [img, top, bottom, left, right])

  const applyPreset = (next: CropPreset) => {
    setPreset(next)
    if (!img) return
    const w = img.width
    const h = img.height
    let t = 0
    let b = 0
    let l = 0
    let r = 0
    if (next === 'square') {
      if (h > w) {
        t = b = Math.min(38, Math.round(((h - w) / 2 / h) * 100))
      } else if (w > h) {
        l = r = Math.min(38, Math.round(((w - h) / 2 / w) * 100))
      }
    } else if (next === 'portrait') {
      const targetH = w * 1.25
      if (h > targetH) {
        t = b = Math.min(38, Math.round(((h - targetH) / 2 / h) * 100))
      }
    }
    setTop(t)
    setBottom(b)
    setLeft(l)
    setRight(r)
  }

  const confirm = () => {
    const canvas = canvasRef.current
    if (!canvas || loadError) return
    let outUrl = ''
    let fmt = 'WebP'
    try {
      outUrl = canvas.toDataURL('image/webp', 0.95)
      if (!outUrl.startsWith('data:image/webp')) {
        outUrl = canvas.toDataURL('image/png')
        fmt = 'PNG'
      }
    } catch {
      outUrl = canvas.toDataURL('image/png')
      fmt = 'PNG'
    }
    const kb = Math.max(4, Math.round((outUrl.length * 0.75) / 1024))
    onApply({
      dataUrl: outUrl,
      origDataUrl: sourceUrl,
      meta: `${canvas.width}×${canvas.height} px · ${kb} KB ${fmt}`,
    })
  }

  const presetBtn = (id: CropPreset, label: string) => {
    const active = preset === id
    return (
      <button
        type="button"
        aria-pressed={active}
        onClick={() => applyPreset(id)}
        className={`min-h-[40px] lg:min-h-0 px-2.5 py-1 border font-mono text-[9px] uppercase transition-colors inline-flex items-center ${
          active
            ? 'border-deep-charcoal bg-deep-charcoal text-paper-low'
            : 'border-hairline-strong bg-warm-ivory text-deep-charcoal hover:border-deep-charcoal'
        }`}
      >
        {label}
      </button>
    )
  }

  const slider = (
    label: string,
    value: number,
    setter: (v: number) => void,
  ) => (
    <div>
      <div className="flex justify-between font-mono text-[9px] uppercase tracking-wider text-warm-stone">
        <span>{label}</span>
        <span className="tabular-nums">{value}%</span>
      </div>
      <input
        type="range"
        min="0"
        max="40"
        value={value}
        aria-label={label}
        onChange={(e) => {
          setPreset('full')
          setter(Number(e.target.value))
        }}
        className="ed-range"
      />
    </div>
  )

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Potong dan Rapikan Screenshot QRIS"
      tabIndex={-1}
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel()
      }}
      className="fixed inset-0 z-[70] bg-deep-charcoal/75 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6 anim-fade"
    >
      <div
        data-lenis-prevent
        className="w-full max-w-2xl bg-paper-low border border-hairline-strong p-5 sm:p-6 space-y-5 relative max-h-[92vh] overflow-y-auto thin-scroll anim-zoom"
      >
        <div className="flex items-start justify-between gap-3 border-b border-hairline pb-3">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-terracotta">
              Optimasi QRIS · Canvas Tajam
            </p>
            <h3 className="font-serif text-2xl text-deep-charcoal leading-tight">
              Potong &amp; Rapikan Screenshot QRIS
            </h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Tutup modal crop QRIS"
            className="min-w-[40px] min-h-[40px] px-2.5 py-1 border border-hairline-strong font-mono text-[12px] hover:border-terracotta hover:text-terracotta hover:bg-soft-linen transition-colors inline-flex items-center justify-center shrink-0"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
          <div className="sm:col-span-6 flex flex-col items-center">
            <div className="w-full max-w-[260px] bg-white p-4 border border-hairline shadow-inner flex items-center justify-center">
              {loadError ? (
                <p className="p-4 text-[11px] text-terracotta text-center">
                  Gambar QRIS tidak dapat dibaca. Unggah file lain.
                </p>
              ) : (
                <canvas
                  ref={canvasRef}
                  className="max-w-full max-h-[240px] block"
                />
              )}
            </div>
            <p className="font-mono text-[10px] text-warm-stone mt-2 tabular-nums">
              {dimLabel}
            </p>
          </div>

          <div className="sm:col-span-6 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {presetBtn('full', 'Penuh')}
              {presetBtn('square', 'Persegi 1:1')}
              {presetBtn('portrait', 'Potrait 4:5')}
            </div>
            <div className="space-y-1 text-[11px]">
              {slider('Potong Atas', top, setTop)}
              {slider('Potong Bawah', bottom, setBottom)}
              {slider('Potong Kiri', left, setLeft)}
              {slider('Potong Kanan', right, setRight)}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-hairline">
          <span className="font-mono text-[9px] text-warm-stone">
            Ekspor WebP q=0.95 (fallback PNG) · maks. 960px
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onCancel}
              className="min-h-[40px] px-3.5 py-2 border border-hairline-strong font-mono text-[10px] uppercase hover:border-deep-charcoal hover:bg-soft-linen transition-colors"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={confirm}
              disabled={loadError}
              className="min-h-[40px] px-4 py-2 bg-terracotta hover:bg-terracotta-dark text-paper-low font-mono text-[10px] uppercase tracking-wider transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Terapkan QRIS
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
