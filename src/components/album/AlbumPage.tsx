import { Link } from '@tanstack/react-router'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { DemoLink } from '#/components/DemoLink'
import {
  lockPageScroll,
  unlockPageScroll,
  useLenis,
} from '#/hooks/useLenis'
import { SEED_ALBUM_PHOTOS } from '#/lib/album-photos'
import type { AlbumPhoto } from '#/lib/album-photos'
import {
  formatIndonesianDate,
  pad2,
  safeCopyText,
  slugifyCouple,
} from '#/lib/helpers'
import { downloadQrCardSvg } from '#/lib/qr-card'
import { DEFAULT_STUDIO_STATE } from '#/lib/studio-state'

export type AlbumData = {
  slug: string
  couple: string
  dateIso: string
  location: string
}

type FilterKey = 'all' | 'mine'

type UploadItem = { dataUrl: string; sizeMb: number }

function generateSimulatedWeddingPhoto(
  couple: string,
  dateIso: string,
  uploader: string,
): string {
  const canvas = document.createElement('canvas')
  canvas.width = 800
  canvas.height = 600
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  ctx.fillStyle = '#EFEAE0'
  ctx.fillRect(0, 0, 800, 600)

  const grad = ctx.createLinearGradient(0, 0, 800, 600)
  grad.addColorStop(0, '#E7D8C9')
  grad.addColorStop(1, '#C9B7A2')
  ctx.fillStyle = grad
  ctx.fillRect(36, 36, 728, 456)

  ctx.strokeStyle = 'rgba(28, 26, 23, 0.25)'
  ctx.lineWidth = 2
  ctx.strokeRect(52, 52, 696, 424)

  ctx.fillStyle = '#FAF8F4'
  ctx.font = 'italic 54px Georgia, serif'
  ctx.textAlign = 'center'
  ctx.fillText(couple || 'Nadia & Raka', 400, 260)

  ctx.fillStyle = '#1C1A17'
  ctx.font = '500 18px monospace'
  ctx.fillText('MOMEN FOTO BARENG TAMU', 400, 310)

  ctx.fillStyle = '#666059'
  ctx.font = '15px sans-serif'
  ctx.fillText(
    `Diambil oleh ${uploader} · ${formatIndonesianDate(dateIso)}`,
    400,
    545,
  )

  return canvas.toDataURL('image/jpeg', 0.9)
}

export function AlbumPage({ data }: { data: AlbumData }) {
  const { couple, dateIso, slug } = data
  const albumSlug = slugifyCouple(couple) || slug
  const sharePath = `twoofus.id/${albumSlug}/album`
  const dateLabel = formatIndonesianDate(dateIso)

  const [photos, setPhotos] = useState<AlbumPhoto[]>(SEED_ALBUM_PHOTOS)
  const [filter, setFilter] = useState<FilterKey>('all')
  const [uploaderName, setUploaderName] = useState('Budi & Teman Kampus')
  const [caption, setCaption] = useState('')
  const [uploadVisible, setUploadVisible] = useState(false)
  const [uploadPct, setUploadPct] = useState(0)
  const [uploadLabel, setUploadLabel] = useState(
    'Mengunggah ke penyimpanan bersama...',
  )
  const [shareCopied, setShareCopied] = useState(false)
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(
    null,
  )

  const uploadTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const hideStatusTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const shareResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const lenisRef = useLenis()

  const totalMb = useMemo(
    () => photos.reduce((acc, item) => acc + item.sizeMb, 0),
    [photos],
  )
  const filtered = useMemo(
    () => (filter === 'mine' ? photos.filter((p) => p.mine) : photos),
    [filter, photos],
  )

  useEffect(() => {
    return () => {
      if (uploadTimerRef.current) clearInterval(uploadTimerRef.current)
      if (hideStatusTimerRef.current) clearTimeout(hideStatusTimerRef.current)
      if (shareResetTimerRef.current) clearTimeout(shareResetTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (!lightbox) {
      unlockPageScroll(lenisRef.current)
      return
    }
    lockPageScroll(lenisRef.current)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      unlockPageScroll(lenisRef.current)
    }
  }, [lightbox, lenisRef])

  const simulateUploadAndSave = useCallback(
    (items: UploadItem | UploadItem[]) => {
      const list = Array.isArray(items) ? items : [items]
      if (list.length === 0) return

      if (uploadTimerRef.current) {
        clearInterval(uploadTimerRef.current)
        uploadTimerRef.current = null
      }
      if (hideStatusTimerRef.current) {
        clearTimeout(hideStatusTimerRef.current)
        hideStatusTimerRef.current = null
      }

      const uploader = uploaderName.trim() || 'Tamu Undangan'
      const cap = caption.trim() || 'Foto bareng di sesi pernikahan!'

      setUploadVisible(true)
      setUploadLabel(
        list.length > 1
          ? `Mengunggah ${list.length} foto ke penyimpanan bersama...`
          : 'Mengunggah ke penyimpanan bersama...',
      )
      let pct = 15
      setUploadPct(pct)

      uploadTimerRef.current = setInterval(() => {
        pct = Math.min(100, pct + 28)
        setUploadPct(pct)

        if (pct >= 100) {
          if (uploadTimerRef.current) {
            clearInterval(uploadTimerRef.current)
            uploadTimerRef.current = null
          }
          const now = new Date()
          const timeLabel = `${pad2(now.getHours())}.${pad2(now.getMinutes())} WIB`

          setPhotos((prev) => {
            const next = list.map((item, idx) => ({
              id: `u${Date.now()}-${idx}`,
              src: item.dataUrl,
              uploader,
              caption: cap,
              time: timeLabel,
              sizeMb: Math.max(0.4, Number(item.sizeMb) || 2.1),
              mine: true,
            }))
            return [...next, ...prev]
          })
          setCaption('')
          setUploadLabel(
            list.length > 1
              ? `${list.length} foto berhasil tersimpan di tautan album bersama.`
              : 'Foto berhasil tersimpan di tautan album bersama.',
          )
          hideStatusTimerRef.current = setTimeout(() => {
            setUploadVisible(false)
          }, 2200)
        }
      }, 120)
    },
    [caption, uploaderName],
  )

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : []
    if (files.length === 0) return

    const loaded: UploadItem[] = []
    let remaining = files.length

    files.forEach((file) => {
      const reader = new FileReader()
      reader.onload = (ev) => {
        if (ev.target && typeof ev.target.result === 'string') {
          const mb = file.size ? file.size / (1024 * 1024) : 2.4
          loaded.push({ dataUrl: ev.target.result, sizeMb: mb })
        }
        remaining -= 1
        if (remaining === 0 && loaded.length > 0) {
          simulateUploadAndSave(loaded)
        }
      }
      reader.onerror = () => {
        remaining -= 1
        if (remaining === 0 && loaded.length > 0) {
          simulateUploadAndSave(loaded)
        }
      }
      reader.readAsDataURL(file)
    })

    e.target.value = ''
  }

  const onSimulateSnap = () => {
    const dataUrl = generateSimulatedWeddingPhoto(
      couple,
      dateIso,
      uploaderName.trim() || 'Tamu Undangan',
    )
    if (dataUrl) simulateUploadAndSave({ dataUrl, sizeMb: 1.8 })
  }

  const onCopyShare = () => {
    void safeCopyText(`https://twoofus.id/${albumSlug}/album`).then((ok) => {
      setShareCopied(ok)
      if (shareResetTimerRef.current) clearTimeout(shareResetTimerRef.current)
      shareResetTimerRef.current = setTimeout(() => {
        setShareCopied(false)
      }, 1800)
    })
  }

  return (
    <div
      id="page-album"
      className="min-h-[100dvh] w-full bg-warm-ivory paper-surface-grain text-deep-charcoal"
    >
      <header className="sticky top-0 z-40 bg-warm-ivory/94 backdrop-blur-md border-b border-hairline">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Link
              to="/"
              id="album-back-btn"
              className="taste-btn inline-flex items-center gap-1.5 min-h-[44px] px-3 text-xs font-medium rounded border border-hairline-strong bg-paper-low text-deep-charcoal hover:bg-soft-linen"
            >
              <span aria-hidden="true">&larr;</span>
              <span>Beranda</span>
            </Link>
            <DemoLink
              couple={couple}
              theme={DEFAULT_STUDIO_STATE.theme}
              dateIso={dateIso}
              location={data.location}
              id="album-to-inv-btn"
              aria-label="Lihat undangan"
              className="taste-btn inline-flex items-center gap-1 min-h-[44px] px-3 text-xs font-medium rounded border border-hairline bg-warm-ivory text-warm-stone hover:text-deep-charcoal"
            >
              <span
                className="material-symbols-outlined text-sm"
                aria-hidden="true"
              >
                mail
              </span>
              <span className="hidden sm:inline">Lihat Undangan</span>
            </DemoLink>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="album-download-qr-btn"
              type="button"
              aria-label="Unduh kartu QR cetak"
              className="taste-btn inline-flex items-center gap-1.5 min-h-[44px] px-3 text-xs font-medium rounded border border-hairline-strong bg-paper-low text-deep-charcoal hover:bg-soft-linen"
              onClick={() => downloadQrCardSvg(couple, dateIso)}
            >
              <span
                className="material-symbols-outlined text-sm"
                aria-hidden="true"
              >
                qr_code_2
              </span>
              <span className="hidden sm:inline">Kartu QR Cetak</span>
            </button>
            <button
              id="album-copy-share-btn"
              type="button"
              className="taste-btn inline-flex items-center gap-1.5 min-h-[44px] px-3.5 text-xs font-medium rounded bg-deep-charcoal text-warm-ivory hover:bg-terracotta whitespace-nowrap"
              onClick={onCopyShare}
            >
              <span
                className="material-symbols-outlined text-sm"
                aria-hidden="true"
              >
                share
              </span>
              <span id="album-copy-share-label" className="whitespace-nowrap">
                <span className="sm:hidden">
                  {shareCopied ? 'Tersalin' : 'Salin'}
                </span>
                <span className="hidden sm:inline">
                  {shareCopied ? 'Tautan Tersalin' : 'Salin Link Album'}
                </span>
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1040px] mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-10">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-paper-low border border-hairline rounded-md p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-forest bg-forest/10 px-2.5 py-1 rounded mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-forest" />
                <span>ALBUM FOTO BERSAMA · SHARED STORAGE</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl leading-tight font-normal text-deep-charcoal">
                Momen Pernikahan{' '}
                <span
                  id="album-couple-heading"
                  className="font-script text-4xl sm:text-5xl text-terracotta ml-1"
                >
                  {couple}
                </span>
              </h1>
              <p className="text-sm text-warm-stone mt-2 leading-relaxed">
                <span id="album-date-subtitle">{dateLabel}</span> · Semua tamu
                yang membuka tautan ini dapat mengunggah hasil foto bareng dan
                mengunduh kenangan acara dengan kualitas asli.
              </p>
            </div>

            <div className="pt-4 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs text-deep-charcoal bg-warm-ivory border border-hairline px-3 py-2 rounded">
                <span
                  className="material-symbols-outlined text-base text-forest"
                  aria-hidden="true"
                >
                  link
                </span>
                <span id="album-share-url-display" className="truncate">
                  {sharePath}
                </span>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs text-warm-stone shrink-0">
                <span>
                  <strong
                    id="album-total-photos"
                    className="text-deep-charcoal tabular-nums"
                  >
                    {photos.length}
                  </strong>{' '}
                  Foto
                </span>
                <span aria-hidden="true">·</span>
                <span id="album-storage-text" className="tabular-nums">
                  {totalMb.toFixed(1)} MB / 2 GB
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 bg-paper-low border border-hairline rounded-md p-6 flex flex-col items-center justify-between text-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta">
              SCAN QR DI LOKASI ACARA
            </span>
            <div className="bg-white p-3 border border-hairline rounded-sm">
              <svg
                className="w-28 h-28 text-deep-charcoal"
                viewBox="0 0 100 100"
                fill="currentColor"
                aria-label="Kode QR Album Pernikahan"
              >
                <rect
                  x="4"
                  y="4"
                  width="28"
                  height="28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                />
                <rect x="12" y="12" width="12" height="12" />
                <rect
                  x="68"
                  y="4"
                  width="28"
                  height="28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                />
                <rect x="76" y="12" width="12" height="12" />
                <rect
                  x="4"
                  y="68"
                  width="28"
                  height="28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                />
                <rect x="12" y="76" width="12" height="12" />
                <rect x="40" y="6" width="6" height="6" />
                <rect x="52" y="6" width="6" height="6" />
                <rect x="46" y="14" width="6" height="6" />
                <rect x="40" y="24" width="12" height="6" />
                <rect x="58" y="24" width="6" height="6" />
                <rect x="6" y="40" width="6" height="12" />
                <rect x="18" y="40" width="12" height="6" />
                <rect x="18" y="52" width="6" height="6" />
                <rect x="36" y="38" width="8" height="8" />
                <rect x="48" y="38" width="12" height="6" />
                <rect x="42" y="50" width="10" height="10" />
                <rect x="66" y="40" width="6" height="12" />
                <rect x="78" y="40" width="14" height="6" />
                <rect x="78" y="52" width="8" height="8" />
                <rect x="38" y="68" width="12" height="6" />
                <rect x="56" y="68" width="8" height="8" />
                <rect x="42" y="80" width="8" height="12" />
                <rect x="56" y="82" width="10" height="6" />
                <rect x="72" y="70" width="6" height="14" />
                <rect x="84" y="74" width="10" height="6" />
                <rect x="78" y="86" width="14" height="8" />
              </svg>
            </div>
            <p className="text-[11px] text-warm-stone leading-snug">
              Tamu scan QR → langsung terbuka kamera & album ini tanpa login.
            </p>
          </div>
        </section>

        <section className="bg-soft-linen/80 border border-hairline-strong rounded-md p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-deep-charcoal">
                Unggah Foto Bareng
              </h2>
              <p className="text-xs text-warm-stone mt-0.5">
                Ambil langsung dari kamera HP, pilih dari galeri, atau coba
                tombol foto simulasi di bawah.
              </p>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-warm-stone">
              JPG / PNG / WEBP
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-4">
              <label
                htmlFor="album-uploader-name"
                className="block font-mono text-[11px] uppercase tracking-wider text-warm-stone mb-1"
              >
                Nama Kamu / Kelompok
              </label>
              <input
                id="album-uploader-name"
                type="text"
                value={uploaderName}
                maxLength={36}
                onChange={(e) => setUploaderName(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-paper-low border border-hairline-strong rounded text-deep-charcoal focus:border-terracotta focus:ring-1 focus:ring-terracotta"
              />
            </div>
            <div className="md:col-span-4">
              <label
                htmlFor="album-photo-caption"
                className="block font-mono text-[11px] uppercase tracking-wider text-warm-stone mb-1"
              >
                Catatan Singkat (Opsional)
              </label>
              <input
                id="album-photo-caption"
                type="text"
                placeholder="Misal: Foto bareng di pelaminan!"
                maxLength={60}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-paper-low border border-hairline-strong rounded text-deep-charcoal focus:border-terracotta focus:ring-1 focus:ring-terracotta"
              />
            </div>
            <div className="md:col-span-4 flex flex-wrap sm:flex-nowrap gap-2">
              <label className="taste-btn flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 text-xs font-medium rounded bg-terracotta text-paper-low hover:bg-terracotta-dark cursor-pointer">
                <span
                  className="material-symbols-outlined text-base"
                  aria-hidden="true"
                >
                  photo_camera
                </span>
                <span>Ambil / Pilih Foto</span>
                <input
                  ref={fileInputRef}
                  id="album-file-input"
                  type="file"
                  accept="image/*"
                  capture="environment"
                  multiple
                  className="sr-only"
                  onChange={onFileChange}
                />
              </label>
              <button
                id="album-simulate-snap-btn"
                type="button"
                className="taste-btn min-h-[44px] px-3.5 text-xs font-medium rounded border border-hairline-strong bg-paper-low text-deep-charcoal hover:bg-warm-ivory shrink-0"
                onClick={onSimulateSnap}
              >
                Foto Simulasi
              </button>
            </div>
          </div>

          <div
            id="album-upload-status"
            className={`${uploadVisible ? '' : 'hidden '}bg-paper-low border border-hairline rounded p-3.5 space-y-2`}
          >
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span id="album-upload-label" className="text-deep-charcoal">
                {uploadLabel}
              </span>
              <span id="album-upload-pct" className="text-forest tabular-nums">
                {uploadPct}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-soft-linen rounded-full overflow-hidden">
              <div
                id="album-upload-bar"
                className="h-full bg-forest transition-all duration-150"
                style={{ width: `${uploadPct}%` }}
              />
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-3">
            <div
              className="flex items-center gap-4 text-sm"
              role="group"
              aria-label="Filter foto album"
            >
              <button
                type="button"
                data-album-filter="all"
                aria-pressed={filter === 'all'}
                className={`album-filter-btn min-h-[38px] pb-1 border-b-2 ${
                  filter === 'all'
                    ? 'border-terracotta text-deep-charcoal font-medium'
                    : 'border-transparent text-warm-stone hover:text-deep-charcoal'
                }`}
                onClick={() => setFilter('all')}
              >
                Semua Foto
              </button>
              <button
                type="button"
                data-album-filter="mine"
                aria-pressed={filter === 'mine'}
                className={`album-filter-btn min-h-[38px] pb-1 border-b-2 ${
                  filter === 'mine'
                    ? 'border-terracotta text-deep-charcoal font-medium'
                    : 'border-transparent text-warm-stone hover:text-deep-charcoal'
                }`}
                onClick={() => setFilter('mine')}
              >
                Unggahan Kamu
              </button>
            </div>
            <span className="font-mono text-[11px] text-warm-stone">
              Ketuk foto untuk perbesar atau unduh
            </span>
          </div>

          <div
            id="album-photo-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.length === 0 ? (
              <div className="col-span-full bg-paper-low border border-dashed border-hairline-strong rounded-md p-10 text-center space-y-2">
                <p className="font-serif text-2xl text-deep-charcoal">
                  Belum ada foto dari perangkatmu.
                </p>
                <p className="text-xs text-warm-stone">
                  Gunakan tombol &quot;Ambil / Pilih Foto&quot; atau &quot;Foto
                  Simulasi&quot; di atas untuk mencoba mengunggah ke album
                  bersama.
                </p>
              </div>
            ) : (
              filtered.map((photo) => (
                <article
                  key={photo.id}
                  className="taste-card anim-in bg-paper-low border border-hairline rounded-md overflow-hidden flex flex-col justify-between"
                >
                  <button
                    type="button"
                    className="w-full aspect-[4/3] bg-soft-linen overflow-hidden block text-left"
                    aria-label={`Perbesar foto dari ${photo.uploader}`}
                    onClick={() =>
                      setLightbox({
                        src: photo.src,
                        alt: photo.caption || `Foto oleh ${photo.uploader}`,
                      })
                    }
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption || `Foto oleh ${photo.uploader}`}
                      loading="lazy"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </button>
                  <div className="p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <strong className="text-xs font-semibold text-deep-charcoal truncate">
                          {photo.uploader}
                        </strong>
                        {photo.mine ? (
                          <span className="px-1.5 py-0.5 font-mono text-[11px] rounded bg-forest/10 text-forest shrink-0">
                            BARU
                          </span>
                        ) : null}
                      </div>
                      <span className="font-mono text-[11px] text-warm-stone shrink-0">
                        {photo.time}
                      </span>
                    </div>
                    <p className="text-xs text-warm-stone leading-snug">
                      {photo.caption || 'Diunggah lewat QR Album Bersama'}
                    </p>
                    <div className="pt-2.5 border-t border-hairline flex items-center justify-between text-[11px] font-mono">
                      <span className="text-warm-stone tabular-nums">
                        {photo.sizeMb.toFixed(1)} MB
                      </span>
                      <a
                        href={photo.src}
                        download={`twoofus-${albumSlug}-${photo.id}.jpg`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-terracotta hover:underline underline-offset-4"
                      >
                        Unduh Foto ↓
                      </a>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      </main>

      {lightbox ? (
        <div
          id="gallery-lightbox"
          className="anim-fade fixed inset-0 z-[110] bg-deep-charcoal/92 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau foto ukuran penuh"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightbox(null)
          }}
        >
          <button
            id="lightbox-close-btn"
            type="button"
            aria-label="Tutup pratinjau foto"
            className="fixed top-4 right-4 w-11 h-11 rounded-full bg-paper-low/15 text-paper-low border border-paper-low/30 flex items-center justify-center hover:bg-paper-low/25"
            onClick={() => setLightbox(null)}
          >
            <span
              className="material-symbols-outlined text-xl"
              aria-hidden="true"
            >
              close
            </span>
          </button>
          <img
            id="lightbox-img"
            src={lightbox.src}
            alt={lightbox.alt}
            className="anim-zoom max-w-full max-h-[85dvh] rounded border border-paper-low/20 object-contain"
          />
        </div>
      ) : null}
    </div>
  )
}
