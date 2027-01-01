import { useRef, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { safeCopyText } from '#/lib/helpers'
import {
  PHOTOS,
  THEMES,
  THEME_IDS,
  compressPhoto,
  defaultSchedules,
  formatDateID,
  slugify,
  uid,
} from '#/lib/studio-dashboard'
import type {
  DashboardState,
  ScheduleItem,
  StoryItem,
} from '#/lib/studio-dashboard'

type Props = {
  state: DashboardState
  setState: Dispatch<SetStateAction<DashboardState>>
  toast: (msg: string) => void
  jumpPreview: (sec: string) => void
  onDownloadIcs: () => void
  onQrisFile: (file: File | undefined) => void
  onDemoQris: () => void
  onRecropQris: () => void
  qrisError: string | null
}

const SCHEDULE_PRESETS = [
  'Pemberkatan',
  'Ngunduh Mantu',
  'Syukuran',
  'Acara Kustom',
]

const PRESET_TIMES: Record<string, [string, string]> = {
  Pemberkatan: ['09:00', '11:00'],
  'Ngunduh Mantu': ['10:00', '14:00'],
  Syukuran: ['18:30', '21:00'],
}

export function EditorTab({
  state,
  setState,
  toast,
  jumpPreview,
  onDownloadIcs,
  onQrisFile,
  onDemoQris,
  onRecropQris,
  qrisError,
}: Props) {
  const [dragOver, setDragOver] = useState(false)
  const qrisInputRef = useRef<HTMLInputElement>(null)

  const patch = (partial: Partial<DashboardState>) =>
    setState((prev) => ({ ...prev, ...partial }))

  const patchQris = (partial: Partial<DashboardState['qris']>) =>
    setState((prev) => ({ ...prev, qris: { ...prev.qris, ...partial } }))

  const patchSchedule = (idx: number, partial: Partial<ScheduleItem>) =>
    setState((prev) => ({
      ...prev,
      schedules: prev.schedules.map((s, i) =>
        i === idx ? { ...s, ...partial } : s,
      ),
    }))

  const patchStory = (idx: number, partial: Partial<StoryItem>) =>
    setState((prev) => ({
      ...prev,
      stories: prev.stories.map((s, i) =>
        i === idx ? { ...s, ...partial } : s,
      ),
    }))

  const addSchedule = (presetTitle?: string) => {
    const title = presetTitle || 'Acara Baru'
    const [startTime, endTime] =
      title === 'Pemberkatan'
        ? PRESET_TIMES.Pemberkatan
        : title === 'Ngunduh Mantu'
          ? PRESET_TIMES['Ngunduh Mantu']
          : title === 'Syukuran'
            ? PRESET_TIMES.Syukuran
            : ['15:00', '17:00']
    const idxRef = { current: -1 }
    setState((prev) => {
      const last = prev.schedules.at(-1)
      const item: ScheduleItem = {
        id: uid('sch'),
        title,
        date: last ? last.date : '2026-11-14',
        startTime,
        endTime,
        untilDone: false,
        tz: last ? last.tz : 'WIB',
        venue: '',
        address: '',
        maps: '',
        note: '',
        visible: true,
      }
      idxRef.current = prev.schedules.length
      return { ...prev, schedules: [...prev.schedules, item] }
    })
    toast(`Jadwal "${title}" ditambahkan ✓`)
    setTimeout(() => {
      const card = document.querySelector(`[data-sch-idx="${idxRef.current}"]`)
      if (!card) return
      card.scrollIntoView({ behavior: 'smooth', block: 'center' })
      const inp = card.querySelector<HTMLInputElement>(
        '[data-sch-field="title"]',
      )
      if (inp) {
        inp.focus()
        inp.select()
      }
    }, 50)
  }

  const resetSchedules = (silent = false) => {
    patch({ schedules: defaultSchedules() })
    if (!silent) {
      toast('Jadwal dikembalikan ke template Akad Nikah & Resepsi')
    }
  }

  const moveSchedule = (idx: number, dir: -1 | 1) => {
    setState((prev) => {
      const next = [...prev.schedules]
      const target = idx + dir
      if (target < 0 || target >= next.length) return prev
      ;[next[idx], next[target]] = [next[target], next[idx]]
      return { ...prev, schedules: next }
    })
  }

  const deleteSchedule = (idx: number) => {
    setState((prev) => ({
      ...prev,
      schedules: prev.schedules.filter((_, i) => i !== idx),
    }))
    toast('Jadwal dihapus')
  }

  const addStory = () => {
    let newIdx = -1
    setState((prev) => {
      newIdx = prev.stories.length
      return {
        ...prev,
        stories: [
          ...prev.stories,
          { id: uid('sty'), title: '', period: '', body: '', photo: '' },
        ],
      }
    })
    toast(`Section cerita ke-${newIdx + 1} ditambahkan ✓`)
    setTimeout(() => {
      const card = document.querySelector(`[data-story-idx="${newIdx}"]`)
      if (!card) return
      card.scrollIntoView({ behavior: 'smooth', block: 'center' })
      const inp = card.querySelector<HTMLInputElement>(
        '[data-story-field="title"]',
      )
      if (inp) inp.focus()
    }, 50)
  }

  const moveStory = (idx: number, dir: -1 | 1) => {
    setState((prev) => {
      const next = [...prev.stories]
      const target = idx + dir
      if (target < 0 || target >= next.length) return prev
      ;[next[idx], next[target]] = [next[target], next[idx]]
      return { ...prev, stories: next }
    })
  }

  const deleteStory = (idx: number) => {
    setState((prev) => ({
      ...prev,
      stories: prev.stories.filter((_, i) => i !== idx),
    }))
    toast('Section cerita dihapus')
  }

  const handleCoverUpload = async (file: File | undefined) => {
    if (!file) return
    try {
      const res = await compressPhoto(file, 900, 0.82)
      patch({ coverUrl: res.url })
      toast('Foto sampul diperbarui ✓')
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Foto sampul gagal diproses.')
    }
  }

  const handleGalleryUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    for (const file of Array.from(files)) {
      try {
        const res = await compressPhoto(file, 900, 0.78)
        setState((prev) => ({
          ...prev,
          gallery: [
            ...prev.gallery,
            { id: uid('gal'), url: res.url, caption: '', sizeKb: res.sizeKb },
          ],
        }))
      } catch (err) {
        toast(
          err instanceof Error ? err.message : 'Foto galeri gagal diproses.',
        )
      }
    }
  }

  const handleStoryPhoto = async (idx: number, file: File | undefined) => {
    if (!file) return
    try {
      const res = await compressPhoto(file, 800, 0.78)
      patchStory(idx, { photo: res.url })
      toast('Foto momen ditambahkan ✓')
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Foto momen gagal diproses.')
    }
  }

  const copySlug = () => {
    void safeCopyText(`https://twoofus.id/2026/${state.slug}`).then((ok) =>
      toast(ok ? 'Link undangan disalin ✓' : 'Gagal menyalin'),
    )
  }

  const theme = THEMES[state.theme]

  return (
    <section
      id="tab-editor"
      className="tab-panel is-active divide-y divide-hairline"
    >
      <div className="px-5 sm:px-8 py-6 bg-paper-low/50 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-terracotta">
            BAB 01 / KURASI UNDANGAN
          </p>
          <h1 className="font-serif text-3xl sm:text-[36px] leading-tight text-deep-charcoal mt-0.5">
            Editor Undangan
          </h1>
        </div>
        <span className="font-mono text-[10px] text-warm-stone">
          Perubahan langsung tampil di pratinjau HP →
        </span>
      </div>

      {/* 01 / TEMA & LINK */}
      <div id="sec-tema" className="px-5 sm:px-8 py-6 space-y-5 scroll-mt-20">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-mono text-[10px] tracking-[0.16em] uppercase text-warm-stone">
            01 / Tema Kertas &amp; Tautan Undangan
          </h2>
          <span className="font-mono text-[10px] text-terracotta">
            {theme.name}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-7">
            <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone mb-1">
              Alamat Undangan
            </label>
            <div className="flex items-end gap-2">
              <div className="flex items-baseline flex-1 border-b border-hairline-strong hover:border-deep-charcoal focus-within:border-terracotta focus-within:shadow-[0_1px_0_0_var(--accent-terracotta)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-terracotta transition-colors">
                <span className="font-mono text-[12px] text-warm-stone pb-[7px] shrink-0">
                  twoofus.id/2026/
                </span>
                <input
                  type="text"
                  aria-label="Slug alamat undangan"
                  value={state.slug}
                  onChange={(e) => patch({ slug: slugify(e.target.value) })}
                  className="w-full bg-transparent border-0 py-[7px] font-mono text-[12px] text-deep-charcoal focus:outline-none focus:ring-0"
                />
              </div>
              <button
                type="button"
                onClick={copySlug}
                className="min-h-[40px] lg:min-h-0 px-3 py-1.5 border border-hairline-strong bg-paper-low hover:border-deep-charcoal font-mono text-[10px] uppercase tracking-wider shrink-0 transition-colors inline-flex items-center justify-center"
              >
                Salin
              </button>
            </div>
          </div>
          <div className="md:col-span-5">
            <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone mb-1">
              Tamu Contoh (?to=)
            </label>
            <input
              type="text"
              value={state.sampleGuest}
              onChange={(e) => patch({ sampleGuest: e.target.value })}
              onFocus={() => jumpPreview('pv-sampul')}
              className="ed-input"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
          {THEME_IDS.map((id) => {
            const t = THEMES[id]
            const active = state.theme === id
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  patch({ theme: id })
                  toast(`Tema: ${t.name}`)
                }}
                className={`text-left p-3 border transition-[border-color,box-shadow,transform] ${
                  active
                    ? 'border-terracotta ring-2 ring-terracotta shadow-[0_6px_16px_-10px_rgba(28,26,23,0.4)]'
                    : 'border-hairline hover:border-hairline-strong hover:-translate-y-0.5'
                }`}
                style={{ background: t.bg, color: t.ink }}
              >
                <span className="flex items-start justify-between gap-1.5 mb-1.5">
                  <span
                    className={`${
                      t.scriptTitle
                        ? 'font-serif italic'
                        : 'font-serif uppercase tracking-wider'
                    } text-2xl leading-none`}
                  >
                    Aa
                  </span>
                  <span className="flex items-center gap-1.5 shrink-0">
                    {active ? (
                      <span className="px-1.5 py-0.5 bg-terracotta text-paper-low font-mono text-[9px] uppercase tracking-wider leading-none">
                        Terpilih
                      </span>
                    ) : null}
                    <span
                      className="w-3 h-3 rounded-full border shrink-0"
                      style={{
                        background: t.accent,
                        borderColor:
                          id === 'nusantara'
                            ? 'rgba(245,239,230,0.35)'
                            : 'rgba(28,26,23,0.18)',
                      }}
                    />
                  </span>
                </span>
                <span className="block text-[11px] font-medium truncate">
                  {t.name}
                </span>
                <span
                  className="block font-mono text-[10px] mt-0.5 tabular-nums"
                  style={{ color: t.muted }}
                >
                  {t.bg}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* 02 / DATA MEMPELAI & SAMPUL */}
      <div
        id="sec-mempelai"
        className="px-5 sm:px-8 py-6 space-y-5 scroll-mt-20"
      >
        <h2 className="font-mono text-[10px] tracking-[0.16em] uppercase text-warm-stone">
          02 / Data Mempelai, Sampul &amp; Musik
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-4 space-y-2.5">
            <div className="relative border border-hairline bg-paper-low overflow-hidden aspect-[4/5] max-w-[200px]">
              <img
                src={state.coverUrl || PHOTOS[0]}
                alt="Foto Sampul"
                className="w-full h-full object-cover bg-soft-linen"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <label className="cursor-pointer min-h-[40px] lg:min-h-0 px-2.5 py-1 border border-hairline-strong bg-paper-low hover:border-deep-charcoal font-mono text-[9px] uppercase tracking-wider transition-colors inline-flex items-center">
                Ganti Foto
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={(e) => {
                    void handleCoverUpload(e.target.files?.[0])
                    e.target.value = ''
                  }}
                />
              </label>
              <button
                type="button"
                onClick={() => patch({ coverUrl: PHOTOS[0] })}
                className="min-h-[40px] lg:min-h-0 px-2.5 py-1 border border-hairline bg-warm-ivory hover:border-terracotta text-warm-stone hover:text-terracotta font-mono text-[9px] uppercase transition-colors inline-flex items-center"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="md:col-span-8 space-y-4">
            <div>
              <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone">
                Nama Panggilan Pasangan (Sampul)
              </label>
              <input
                type="text"
                value={state.couple}
                onChange={(e) => patch({ couple: e.target.value })}
                onFocus={() => jumpPreview('pv-sampul')}
                className="ed-input font-serif text-2xl"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2.5 pt-2 border-t border-hairline">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-terracotta">
                  Mempelai Wanita
                </p>
                <input
                  type="text"
                  placeholder="Nama lengkap"
                  value={state.brideFull}
                  onChange={(e) => patch({ brideFull: e.target.value })}
                  onFocus={() => jumpPreview('pv-mempelai')}
                  className="ed-input"
                />
                <input
                  type="text"
                  placeholder="Keterangan orang tua"
                  value={state.brideParents}
                  onChange={(e) => patch({ brideParents: e.target.value })}
                  onFocus={() => jumpPreview('pv-mempelai')}
                  className="ed-input text-[12px]"
                />
              </div>
              <div className="space-y-2.5 pt-2 border-t border-hairline">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-terracotta">
                  Mempelai Pria
                </p>
                <input
                  type="text"
                  placeholder="Nama lengkap"
                  value={state.groomFull}
                  onChange={(e) => patch({ groomFull: e.target.value })}
                  onFocus={() => jumpPreview('pv-mempelai')}
                  className="ed-input"
                />
                <input
                  type="text"
                  placeholder="Keterangan orang tua"
                  value={state.groomParents}
                  onChange={(e) => patch({ groomParents: e.target.value })}
                  onFocus={() => jumpPreview('pv-mempelai')}
                  className="ed-input text-[12px]"
                />
              </div>
            </div>
            <div>
              <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone mb-1">
                Kutipan Pembuka
              </label>
              <textarea
                rows={2}
                value={state.quote}
                onChange={(e) => patch({ quote: e.target.value })}
                onFocus={() => jumpPreview('pv-mempelai')}
                className="ed-textarea font-serif italic text-[14px]"
              />
            </div>
            <div>
              <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone">
                Keterangan Musik Latar (Opsional)
              </label>
              <input
                type="text"
                placeholder="Mis. Acoustic Piano — Kita Selamanya"
                value={state.music}
                onChange={(e) => patch({ music: e.target.value })}
                className="ed-input text-[12px]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 03 / JADWAL ACARA */}
      <div id="sec-jadwal" className="px-5 sm:px-8 py-6 space-y-5 scroll-mt-20">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-mono text-[10px] tracking-[0.16em] uppercase text-warm-stone">
                03 / Jadwal Acara
              </h2>
              <span className="font-mono text-[9px] px-1.5 py-0.5 border border-hairline bg-paper-low text-deep-charcoal tabular-nums">
                {state.schedules.length} Jadwal
              </span>
            </div>
            <p className="text-[12px] text-warm-stone mt-1">
              Atur jumlah jadwal sesuai kebutuhan dan ubah judulnya bebas
              (template awal: Akad Nikah &amp; Resepsi).
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onDownloadIcs}
              className="min-h-[40px] lg:min-h-0 px-3 py-1.5 border border-hairline-strong bg-paper-low hover:border-deep-charcoal font-mono text-[10px] uppercase tracking-wider flex items-center gap-1.5 transition-colors"
            >
              <span className="ms text-[14px]">calendar_add_on</span>
              <span>Unduh .ics</span>
            </button>
            <button
              type="button"
              onClick={() => addSchedule(undefined)}
              className="min-h-[40px] lg:min-h-0 px-3 py-1.5 bg-terracotta hover:bg-terracotta-dark text-paper-low font-mono text-[10px] uppercase tracking-wider transition-colors inline-flex items-center"
            >
              + Tambah Jadwal
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
          <div className="flex flex-wrap gap-1.5">
            {SCHEDULE_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => addSchedule(preset)}
                className="min-h-[40px] lg:min-h-0 px-2.5 py-1 border border-hairline-strong bg-paper-low hover:border-terracotta hover:text-terracotta font-mono text-[10px] transition-colors inline-flex items-center"
              >
                + {preset}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => resetSchedules(false)}
            className="min-h-[40px] lg:min-h-0 font-mono text-[10px] text-warm-stone hover:text-terracotta underline underline-offset-2 transition-colors inline-flex items-center"
          >
            Kembalikan Template (Akad &amp; Resepsi)
          </button>
        </div>

        <div className="space-y-4">
          {state.schedules.length === 0 ? (
            <div className="border border-dashed border-hairline-strong bg-paper-low p-6 text-center space-y-3">
              <p className="text-[12px] text-warm-stone">
                Belum ada jadwal acara. Tambahkan jadwal baru atau kembalikan
                template awal.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => addSchedule(undefined)}
                  className="min-h-[40px] lg:min-h-0 px-3.5 py-1.5 bg-terracotta hover:bg-terracotta-dark text-paper-low font-mono text-[10px] uppercase transition-colors inline-flex items-center"
                >
                  + Tambah Jadwal
                </button>
                <button
                  type="button"
                  onClick={() => resetSchedules(true)}
                  className="min-h-[40px] lg:min-h-0 px-3.5 py-1.5 border border-hairline-strong bg-warm-ivory hover:border-deep-charcoal text-deep-charcoal font-mono text-[10px] uppercase transition-colors inline-flex items-center"
                >
                  Template Akad &amp; Resepsi
                </button>
              </div>
            </div>
          ) : (
            state.schedules.map((s, idx) => {
              const count = state.schedules.length
              const num = String(idx + 1).padStart(2, '0')
              const isVisible = s.visible !== false
              const isUntilDone = Boolean(s.untilDone)
              return (
                <div
                  key={s.id}
                  data-sch-idx={idx}
                  className={`border border-hairline bg-paper-low p-4 sm:p-5 space-y-4 transition-opacity ${
                    isVisible ? '' : 'opacity-55'
                  }`}
                  onFocus={(e) => {
                    if ((e.target as HTMLElement).closest('[data-sch-idx]')) {
                      jumpPreview('pv-jadwal')
                    }
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-hairline">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] font-medium text-terracotta tabular-nums">
                        JADWAL {num}
                      </span>
                      <label className="min-h-[40px] lg:min-h-0 flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isVisible}
                          onChange={(e) =>
                            patchSchedule(idx, { visible: e.target.checked })
                          }
                          className="ed-switch"
                        />
                        <span className="font-mono text-[9px] uppercase tracking-wider text-warm-stone">
                          {isVisible ? 'Tampil' : 'Disembunyikan'}
                        </span>
                      </label>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveSchedule(idx, -1)}
                        className="min-h-[40px] lg:min-h-0 px-2 py-1 border border-hairline bg-warm-ivory hover:border-deep-charcoal font-mono text-[10px] transition-colors inline-flex items-center disabled:opacity-35 disabled:pointer-events-none"
                      >
                        ↑ Naik
                      </button>
                      <button
                        type="button"
                        disabled={idx === count - 1}
                        onClick={() => moveSchedule(idx, 1)}
                        className="min-h-[40px] lg:min-h-0 px-2 py-1 border border-hairline bg-warm-ivory hover:border-deep-charcoal font-mono text-[10px] transition-colors inline-flex items-center disabled:opacity-35 disabled:pointer-events-none"
                      >
                        ↓ Turun
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteSchedule(idx)}
                        className="min-h-[40px] lg:min-h-0 px-2 py-1 border border-terracotta/30 text-terracotta hover:bg-terracotta hover:text-paper-low font-mono text-[10px] transition-colors inline-flex items-center"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-7">
                      <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone">
                        Judul Acara
                      </label>
                      <input
                        type="text"
                        data-sch-field="title"
                        value={s.title}
                        placeholder="Mis. Akad Nikah / Resepsi"
                        onChange={(e) =>
                          patchSchedule(idx, { title: e.target.value })
                        }
                        className="ed-input font-serif text-lg font-medium"
                      />
                    </div>
                    <div className="sm:col-span-5">
                      <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone">
                        Tanggal Acara
                      </label>
                      <input
                        type="date"
                        value={s.date}
                        onChange={(e) =>
                          patchSchedule(idx, { date: e.target.value })
                        }
                        className="ed-input font-mono text-[11px]"
                      />
                      <p className="font-mono text-[9px] text-warm-stone mt-1">
                        {formatDateID(s.date)}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-12 gap-3 items-end">
                    <div className="col-span-1 sm:col-span-3">
                      <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone">
                        Mulai
                      </label>
                      <input
                        type="time"
                        value={s.startTime}
                        onChange={(e) =>
                          patchSchedule(idx, { startTime: e.target.value })
                        }
                        className="ed-input font-mono text-[11px]"
                      />
                    </div>
                    <div className="col-span-1 sm:col-span-3">
                      <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone">
                        Selesai
                      </label>
                      <input
                        type="time"
                        value={s.endTime}
                        disabled={isUntilDone}
                        onChange={(e) =>
                          patchSchedule(idx, { endTime: e.target.value })
                        }
                        className={`ed-input font-mono text-[11px] ${
                          isUntilDone ? 'opacity-40 cursor-not-allowed' : ''
                        }`}
                      />
                    </div>
                    <div className="col-span-1 sm:col-span-2">
                      <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone">
                        Zona
                      </label>
                      <select
                        value={s.tz || 'WIB'}
                        onChange={(e) =>
                          patchSchedule(idx, { tz: e.target.value })
                        }
                        className="ed-input font-mono text-[11px] bg-transparent"
                      >
                        <option value="WIB">WIB</option>
                        <option value="WITA">WITA</option>
                        <option value="WIT">WIT</option>
                      </select>
                    </div>
                    <div className="col-span-1 sm:col-span-4 pb-1">
                      <label className="min-h-[40px] lg:min-h-0 flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isUntilDone}
                          onChange={(e) =>
                            patchSchedule(idx, { untilDone: e.target.checked })
                          }
                          className="accent-[#9C4428] w-4 h-4 lg:w-3.5 lg:h-3.5"
                        />
                        <span className="text-[11px] text-deep-charcoal">
                          Sampai selesai
                        </span>
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone">
                        Nama Lokasi / Gedung
                      </label>
                      <input
                        type="text"
                        value={s.venue}
                        placeholder="Mis. Plataran Senayan"
                        onChange={(e) =>
                          patchSchedule(idx, { venue: e.target.value })
                        }
                        className="ed-input"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone">
                        Link Google Maps
                      </label>
                      <input
                        type="url"
                        value={s.maps}
                        placeholder="https://maps.google.com/..."
                        onChange={(e) =>
                          patchSchedule(idx, { maps: e.target.value })
                        }
                        className="ed-input font-mono text-[11px]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-7">
                      <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone">
                        Alamat Lengkap
                      </label>
                      <input
                        type="text"
                        value={s.address}
                        placeholder="Jl. ..."
                        onChange={(e) =>
                          patchSchedule(idx, { address: e.target.value })
                        }
                        className="ed-input text-[12px]"
                      />
                    </div>
                    <div className="sm:col-span-5">
                      <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone">
                        Catatan / Dresscode (Opsional)
                      </label>
                      <input
                        type="text"
                        value={s.note}
                        placeholder="Mis. Batik / Putih"
                        onChange={(e) =>
                          patchSchedule(idx, { note: e.target.value })
                        }
                        className="ed-input text-[12px]"
                      />
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>

        <button
          type="button"
          onClick={() => addSchedule(undefined)}
          className="w-full min-h-[40px] lg:min-h-0 py-2.5 border border-dashed border-hairline-strong hover:border-terracotta hover:text-terracotta bg-paper-low/60 font-mono text-[10px] uppercase tracking-wider text-warm-stone transition-colors"
        >
          + Tambah Jadwal Acara Baru
        </button>
      </div>

      {/* 04 / CERITA SINGKAT */}
      <div
        id="sec-cerita"
        className="px-5 sm:px-8 py-6 space-y-5 scroll-mt-20 bg-paper-low/35"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-mono text-[10px] tracking-[0.16em] uppercase text-warm-stone">
                04 / Cerita Singkat
              </h2>
              <span className="font-mono text-[9px] px-1.5 py-0.5 border border-hairline bg-warm-ivory text-deep-charcoal tabular-nums">
                {state.stories.length} Section
              </span>
            </div>
            <p className="text-[12px] text-warm-stone mt-1">
              Tambahkan momen perjalanan cinta kalian tanpa batas, atur urutan,
              dan lengkapi foto opsional.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <label className="min-h-[40px] lg:min-h-0 flex items-center gap-2 cursor-pointer">
              <span className="font-mono text-[9px] uppercase tracking-wider text-warm-stone hidden sm:inline">
                Tampilkan
              </span>
              <input
                type="checkbox"
                checked={state.storiesEnabled !== false}
                onChange={(e) => patch({ storiesEnabled: e.target.checked })}
                className="ed-switch"
              />
            </label>
            <button
              type="button"
              onClick={addStory}
              className="min-h-[40px] lg:min-h-0 px-3 py-1.5 bg-terracotta hover:bg-terracotta-dark text-paper-low font-mono text-[10px] uppercase tracking-wider transition-colors inline-flex items-center"
            >
              + Tambah Section Cerita
            </button>
          </div>
        </div>

        <div
          className={`space-y-4 ${
            state.storiesEnabled === false ? 'opacity-50' : ''
          }`}
        >
          {state.stories.length === 0 ? (
            <div className="border border-dashed border-hairline-strong bg-warm-ivory p-6 text-center space-y-3">
              <p className="text-[12px] text-warm-stone">
                Belum ada section cerita. Tambahkan momen perjalanan kalian!
              </p>
              <button
                type="button"
                onClick={addStory}
                className="min-h-[40px] lg:min-h-0 px-3.5 py-1.5 bg-terracotta hover:bg-terracotta-dark text-paper-low font-mono text-[10px] uppercase transition-colors inline-flex items-center"
              >
                + Tambah Section Cerita
              </button>
            </div>
          ) : (
            state.stories.map((st, idx) => {
              const count = state.stories.length
              const num = String(idx + 1).padStart(2, '0')
              return (
                <div
                  key={st.id}
                  data-story-idx={idx}
                  className="border border-hairline bg-warm-ivory p-4 sm:p-5 space-y-4"
                  onFocus={(e) => {
                    if ((e.target as HTMLElement).closest('[data-story-idx]')) {
                      jumpPreview('pv-cerita')
                    }
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-hairline">
                    <span className="font-mono text-[10px] font-medium text-terracotta tabular-nums">
                      CERITA {num}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveStory(idx, -1)}
                        className="min-h-[40px] lg:min-h-0 px-2 py-1 border border-hairline bg-paper-low hover:border-deep-charcoal font-mono text-[10px] transition-colors inline-flex items-center disabled:opacity-35 disabled:pointer-events-none"
                      >
                        ↑ Naik
                      </button>
                      <button
                        type="button"
                        disabled={idx === count - 1}
                        onClick={() => moveStory(idx, 1)}
                        className="min-h-[40px] lg:min-h-0 px-2 py-1 border border-hairline bg-paper-low hover:border-deep-charcoal font-mono text-[10px] transition-colors inline-flex items-center disabled:opacity-35 disabled:pointer-events-none"
                      >
                        ↓ Turun
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteStory(idx)}
                        className="min-h-[40px] lg:min-h-0 px-2 py-1 border border-terracotta/30 text-terracotta hover:bg-terracotta hover:text-paper-low font-mono text-[10px] transition-colors inline-flex items-center"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-8">
                      <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone">
                        Judul Momen
                      </label>
                      <input
                        type="text"
                        data-story-field="title"
                        value={st.title}
                        placeholder="Mis. Pertama Bertemu"
                        onChange={(e) =>
                          patchStory(idx, { title: e.target.value })
                        }
                        className="ed-input font-serif text-lg font-medium"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone">
                        Tahun / Periode
                      </label>
                      <input
                        type="text"
                        value={st.period}
                        placeholder="Mis. 2024 atau Oktober 2024"
                        onChange={(e) =>
                          patchStory(idx, { period: e.target.value })
                        }
                        className="ed-input font-mono text-[11px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone mb-1">
                      Isi Cerita
                    </label>
                    <textarea
                      rows={3}
                      value={st.body}
                      placeholder="Ceritakan momen berkesan kalian di sini..."
                      onChange={(e) =>
                        patchStory(idx, { body: e.target.value })
                      }
                      className="ed-textarea leading-relaxed"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {st.photo ? (
                      <>
                        <div className="relative w-16 h-16 border border-hairline overflow-hidden bg-paper-low shrink-0">
                          <img
                            src={st.photo}
                            alt="Foto Momen"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => patchStory(idx, { photo: '' })}
                          className="min-h-[40px] lg:min-h-0 px-2.5 py-1 border border-terracotta/30 text-terracotta hover:bg-terracotta hover:text-paper-low font-mono text-[9px] uppercase transition-colors inline-flex items-center"
                        >
                          Hapus Foto
                        </button>
                      </>
                    ) : (
                      <label className="cursor-pointer min-h-[40px] lg:min-h-0 px-2.5 py-1 border border-hairline-strong bg-paper-low hover:border-deep-charcoal font-mono text-[9px] uppercase tracking-wider inline-flex items-center gap-1 transition-colors">
                        <span className="ms text-[14px]">
                          add_photo_alternate
                        </span>
                        <span>Tambah Foto Momen (Opsional)</span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          className="hidden"
                          onChange={(e) => {
                            void handleStoryPhoto(idx, e.target.files?.[0])
                            e.target.value = ''
                          }}
                        />
                      </label>
                    )}
                  </div>
                </div>
              )
            })
          )}
        </div>

        <button
          type="button"
          onClick={addStory}
          className="w-full min-h-[40px] lg:min-h-0 py-2.5 border border-dashed border-hairline-strong hover:border-terracotta hover:text-terracotta bg-warm-ivory font-mono text-[10px] uppercase tracking-wider text-warm-stone transition-colors"
        >
          + Tambah Section Cerita Baru
        </button>
      </div>

      {/* 05 / GALERI */}
      <div id="sec-galeri" className="px-5 sm:px-8 py-6 space-y-4 scroll-mt-20">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-mono text-[10px] tracking-[0.16em] uppercase text-warm-stone">
            05 / Galeri Pre-Wedding
          </h2>
          <label className="cursor-pointer min-h-[40px] lg:min-h-0 px-3 py-1.5 border border-hairline-strong bg-paper-low hover:border-deep-charcoal font-mono text-[10px] uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors">
            <span className="ms text-[14px]">add_photo_alternate</span>
            <span>Unggah Foto</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              multiple
              className="hidden"
              onChange={(e) => {
                void handleGalleryUpload(e.target.files)
                e.target.value = ''
              }}
            />
          </label>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {state.gallery.map((g, i) => (
            <div
              key={g.id}
              className="border border-hairline bg-paper-low overflow-hidden"
            >
              <div className="relative aspect-[4/5] bg-soft-linen">
                <img
                  src={g.url}
                  alt={g.caption || 'Pre-wedding'}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.visibility = 'hidden'
                  }}
                />
                <button
                  type="button"
                  aria-label={`Hapus foto galeri ${i + 1}`}
                  onClick={() =>
                    patch({
                      gallery: state.gallery.filter((_, idx) => idx !== i),
                    })
                  }
                  className="absolute top-1.5 right-1.5 w-10 h-10 lg:w-6 lg:h-6 bg-deep-charcoal/85 text-warm-ivory font-mono text-[11px] lg:text-[10px] hover:bg-terracotta transition-colors inline-flex items-center justify-center"
                >
                  ✕
                </button>
              </div>
              <input
                type="text"
                aria-label={`Caption foto ${i + 1}`}
                value={g.caption || ''}
                placeholder="Caption opsional"
                onChange={(e) =>
                  patch({
                    gallery: state.gallery.map((x, idx) =>
                      idx === i ? { ...x, caption: e.target.value } : x,
                    ),
                  })
                }
                className="w-full px-2 py-1.5 text-[10px] bg-transparent border-0 border-t border-hairline focus:outline-none focus:ring-0 focus:border-terracotta focus:bg-warm-ivory focus-visible:outline-2 focus-visible:outline-terracotta focus-visible:-outline-offset-2 transition-colors"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 06 / AMPLOP DIGITAL & QRIS */}
      <div
        id="sec-amplop"
        className="px-5 sm:px-8 py-7 space-y-6 bg-paper-low/45 scroll-mt-20"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-mono text-[10px] tracking-[0.16em] uppercase text-terracotta">
              06 / Amplop Digital &amp; QRIS
            </h2>
            <p className="text-[12px] text-warm-stone mt-0.5">
              0% potongan — langsung ke rekening &amp; QRIS asli pengantin.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              patch({
                banks: [
                  ...state.banks,
                  { id: uid('bnk'), name: '', num: '', holder: '' },
                ],
              })
            }
            className="min-h-[40px] lg:min-h-0 px-3 py-1.5 border border-hairline-strong bg-warm-ivory hover:border-deep-charcoal font-mono text-[10px] uppercase tracking-wider transition-colors inline-flex items-center"
          >
            + Tambah Rekening
          </button>
        </div>

        <div className="space-y-3">
          {state.banks.map((b, i) => (
            <div
              key={b.id}
              className="p-4 border border-hairline bg-warm-ivory space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-warm-stone tabular-nums">
                  Rekening / E-Wallet 0{i + 1}
                </span>
                {state.banks.length > 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      patch({
                        banks: state.banks.filter((x) => x.id !== b.id),
                      })
                    }
                    className="min-h-[40px] lg:min-h-0 font-mono text-[10px] text-terracotta hover:underline inline-flex items-center"
                  >
                    Hapus
                  </button>
                ) : null}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone mb-1">
                    Nama Bank / E-Wallet
                  </label>
                  <input
                    type="text"
                    value={b.name}
                    placeholder="BCA / GoPay"
                    onChange={(e) =>
                      patch({
                        banks: state.banks.map((x) =>
                          x.id === b.id ? { ...x, name: e.target.value } : x,
                        ),
                      })
                    }
                    className="ed-input font-medium"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone mb-1">
                    Nomor Rekening / HP
                  </label>
                  <input
                    type="text"
                    value={b.num}
                    placeholder="5420 8819 20"
                    onChange={(e) =>
                      patch({
                        banks: state.banks.map((x) =>
                          x.id === b.id ? { ...x, num: e.target.value } : x,
                        ),
                      })
                    }
                    className="ed-input font-mono text-[12px] tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone mb-1">
                    Atas Nama
                  </label>
                  <input
                    type="text"
                    value={b.holder}
                    placeholder="Nadia Larasati"
                    onChange={(e) =>
                      patch({
                        banks: state.banks.map((x) =>
                          x.id === b.id ? { ...x, holder: e.target.value } : x,
                        ),
                      })
                    }
                    className="ed-input"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* QRIS UPLOAD CARD */}
        <div className="border border-hairline-strong bg-paper-low p-5 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="ms text-[18px] text-terracotta">
                  qr_code_scanner
                </span>
                <h3 className="font-serif text-xl text-deep-charcoal leading-none">
                  QRIS Pembayaran (Unggah Gambar Asli)
                </h3>
              </div>
              <p className="text-[11px] text-warm-stone leading-relaxed max-w-xl">
                Unggah gambar QRIS asli dari m-Banking atau e-Wallet. Sistem{' '}
                <strong>tidak membuat QRIS otomatis</strong> agar payload &amp;
                nama merchant tetap valid. Format{' '}
                <strong>PNG, JPEG, atau WebP</strong> · maks.{' '}
                <strong>2 MB</strong>.
              </p>
            </div>
            <label className="min-h-[40px] lg:min-h-0 flex items-center gap-2 cursor-pointer shrink-0 pt-0.5">
              <span className="font-mono text-[9px] uppercase tracking-wider text-warm-stone hidden sm:inline">
                Tampilkan
              </span>
              <input
                type="checkbox"
                checked={Boolean(state.qris.enabled)}
                onChange={(e) => patchQris({ enabled: e.target.checked })}
                className="ed-switch"
              />
            </label>
          </div>

          {qrisError ? (
            <div className="border border-terracotta bg-terracotta/10 px-3.5 py-2.5 text-[11px] text-terracotta flex items-start gap-2">
              <span className="ms text-[16px] shrink-0 mt-0.5">error</span>
              <span>{qrisError}</span>
            </div>
          ) : null}

          <div
            className={`space-y-4 ${state.qris.enabled ? '' : 'opacity-45'}`}
          >
            {state.qris.dataUrl ? (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                <div className="md:col-span-5 flex flex-col items-center">
                  <div className="w-full max-w-[230px] bg-white p-4 border border-hairline shadow-sm">
                    <img
                      src={state.qris.dataUrl}
                      alt="Pratinjau QRIS"
                      className="w-full aspect-square object-contain block"
                    />
                  </div>
                  <p className="font-mono text-[10px] text-warm-stone mt-2 tabular-nums">
                    {state.qris.meta || 'QRIS tersimpan'}
                  </p>
                </div>
                <div className="md:col-span-7 space-y-4">
                  <div>
                    <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone">
                      Label / Nama Penerima QRIS
                    </label>
                    <input
                      type="text"
                      placeholder="a.n. Nadia Larasati · QRIS GoPay"
                      value={state.qris.label || ''}
                      onChange={(e) => patchQris({ label: e.target.value })}
                      onFocus={() => jumpPreview('pv-amplop')}
                      className="ed-input font-medium"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone">
                      Catatan Tambahan (Opsional)
                    </label>
                    <input
                      type="text"
                      placeholder="Pastikan nama penerima sesuai sebelum membayar"
                      value={state.qris.note || ''}
                      onChange={(e) => patchQris({ note: e.target.value })}
                      onFocus={() => jumpPreview('pv-amplop')}
                      className="ed-input text-[12px]"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <label className="cursor-pointer min-h-[40px] lg:min-h-0 px-3 py-1.5 border border-hairline-strong bg-warm-ivory hover:border-deep-charcoal font-mono text-[10px] uppercase tracking-wider transition-colors inline-flex items-center">
                      Ganti QRIS
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        onChange={(e) => {
                          onQrisFile(e.target.files?.[0])
                          e.target.value = ''
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={onRecropQris}
                      className="min-h-[40px] lg:min-h-0 px-3 py-1.5 border border-hairline-strong bg-warm-ivory hover:border-deep-charcoal font-mono text-[10px] uppercase tracking-wider flex items-center gap-1 transition-colors"
                    >
                      <span className="ms text-[14px]">crop</span>
                      <span>Potong Ulang</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        patchQris({
                          dataUrl: null,
                          origDataUrl: null,
                          meta: '',
                        })
                        toast('Gambar QRIS dihapus')
                      }}
                      className="min-h-[40px] lg:min-h-0 px-3 py-1.5 border border-terracotta/40 text-terracotta hover:bg-terracotta hover:text-paper-low font-mono text-[10px] uppercase tracking-wider transition-colors inline-flex items-center"
                    >
                      Hapus QRIS
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => qrisInputRef.current?.click()}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      qrisInputRef.current?.click()
                    }
                  }}
                  onDragOver={(e) => {
                    e.preventDefault()
                    setDragOver(true)
                  }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={(e) => {
                    e.preventDefault()
                    setDragOver(false)
                    onQrisFile(e.dataTransfer.files.item(0) || undefined)
                  }}
                  className={`border border-dashed ${
                    dragOver ? 'border-terracotta' : 'border-hairline-strong'
                  } bg-warm-ivory/80 hover:border-terracotta transition-colors p-6 text-center cursor-pointer flex flex-col items-center justify-center gap-2`}
                >
                  <span className="ms text-[28px] text-warm-stone">
                    upload_file
                  </span>
                  <p className="text-[12px] font-medium text-deep-charcoal">
                    Seret &amp; lepas gambar QRIS ke sini, atau{' '}
                    <span className="text-terracotta underline underline-offset-2">
                      pilih file
                    </span>
                  </p>
                  <p className="font-mono text-[10px] text-warm-stone">
                    Validasi magic bytes: PNG · JPEG · WebP (maks. 2 MB)
                  </p>
                  <input
                    ref={qrisInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={(e) => {
                      onQrisFile(e.target.files?.[0])
                      e.target.value = ''
                    }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-warm-stone">
                    Belum siap file QRIS asli? Uji alur potong &amp; pratinjau:
                  </span>
                  <button
                    type="button"
                    onClick={onDemoQris}
                    className="min-h-[40px] lg:min-h-0 px-3 py-1.5 border border-hairline-strong bg-warm-ivory hover:border-deep-charcoal font-mono text-[10px] uppercase tracking-wider text-deep-charcoal transition-colors inline-flex items-center"
                  >
                    Muat Contoh Gambar (Demo)
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
