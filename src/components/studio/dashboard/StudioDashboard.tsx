import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, RefObject } from 'react'
import type Lenis from 'lenis'
import { lockPageScroll } from '#/hooks/useLenis'
import { safeCopyText } from '#/lib/helpers'
import {
  THEMES,
  THEME_IDS,
  clearStoredState,
  defaultState,
  downloadAlbumQrSvg,
  downloadIcs,
  downloadQrisImage,
  exportCsv,
  inspectImageMagicBytes,
  loadState,
  makeDemoQrisDataUrl,
  saveState,
  themeVarsStyle,
  uid,
} from '#/lib/studio-dashboard'
import type { DashboardState, DashboardTab } from '#/lib/studio-dashboard'
import { AlbumTab } from './AlbumTab'
import { EditorTab } from './EditorTab'
import { InvitationPreview, OgCardPreview } from './InvitationPreview'
import type { RsvpSubmitPayload } from './InvitationPreview'
import { QrisCropModal } from './QrisCropModal'
import { RsvpTab } from './RsvpTab'
import { useFocusTrap } from './useFocusTrap'
import { WhatsappTab } from './WhatsappTab'

const TABS: Array<{
  id: DashboardTab
  num: string
  label: string
  short: string
}> = [
  { id: 'editor', num: '01', label: 'Editor Undangan', short: 'Editor' },
  { id: 'whatsapp', num: '02', label: 'Sebar WhatsApp', short: 'Sebar WA' },
  { id: 'rsvp', num: '03', label: 'Rekap RSVP', short: 'RSVP' },
  { id: 'album', num: '04', label: 'Album Foto QR', short: 'Album QR' },
]

const EDITOR_SECTIONS: Array<{
  id: string
  label: string
  badge?: 'sch' | 'story'
}> = [
  { id: 'sec-tema', label: 'Tema & Link' },
  { id: 'sec-mempelai', label: 'Mempelai' },
  { id: 'sec-jadwal', label: 'Jadwal Acara', badge: 'sch' },
  { id: 'sec-cerita', label: 'Cerita Singkat', badge: 'story' },
  { id: 'sec-galeri', label: 'Galeri Pre-Wedding' },
  { id: 'sec-amplop', label: 'Amplop & QRIS' },
]

const PV_PILLS: Array<{ id: string; label: string }> = [
  { id: 'pv-sampul', label: 'Sampul' },
  { id: 'pv-mempelai', label: 'Mempelai' },
  { id: 'pv-jadwal', label: 'Jadwal' },
  { id: 'pv-cerita', label: 'Cerita' },
  { id: 'pv-galeri', label: 'Galeri' },
  { id: 'pv-rsvp', label: 'RSVP' },
  { id: 'pv-amplop', label: 'Amplop' },
  { id: 'pv-album', label: 'Album QR' },
]

export function StudioDashboard({
  lenisRef,
}: {
  lenisRef?: RefObject<Lenis | null>
}) {
  const [state, setState] = useState<DashboardState>(() => defaultState())
  const [mounted, setMounted] = useState(false)
  const [activeTab, setActiveTab] = useState<DashboardTab>('editor')
  const [autosaveLabel, setAutosaveLabel] = useState('Tersimpan otomatis')
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const firstSave = useRef(true)

  const [pvMode, setPvMode] = useState<'full' | 'og'>('full')
  const [activePvSection, setActivePvSection] = useState('pv-sampul')
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false)
  const pvWrapRef = useRef<HTMLDivElement>(null)

  const [fullbleedOpen, setFullbleedOpen] = useState(false)
  const [fullbleedDevice, setFullbleedDevice] = useState<'desktop' | 'mobile'>(
    'desktop',
  )
  const [cropSource, setCropSource] = useState<string | null>(null)
  const [qrisError, setQrisError] = useState<string | null>(null)
  const [qrisLightboxOpen, setQrisLightboxOpen] = useState(false)
  const [albumLightboxIdx, setAlbumLightboxIdx] = useState<number | null>(null)
  const [cmdOpen, setCmdOpen] = useState(false)
  const [cmdQuery, setCmdQuery] = useState('')
  const fullbleedDialogRef = useRef<HTMLDivElement>(null)
  const qrisDialogRef = useRef<HTMLDivElement>(null)
  const albumDialogRef = useRef<HTMLDivElement>(null)
  const commandDialogRef = useRef<HTMLDivElement>(null)

  useFocusTrap(fullbleedOpen, fullbleedDialogRef)
  useFocusTrap(qrisLightboxOpen && Boolean(state.qris.dataUrl), qrisDialogRef)
  useFocusTrap(albumLightboxIdx !== null, albumDialogRef)
  useFocusTrap(cmdOpen, commandDialogRef)

  const toast = useCallback((msg: string) => {
    setToastMsg(msg)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToastMsg(null), 2500)
  }, [])

  useEffect(() => {
    setState(loadState())
    setMounted(true)
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current)
    }
  }, [])

  useEffect(() => {
    if (!mounted) return
    if (firstSave.current) {
      firstSave.current = false
      return
    }
    setAutosaveLabel('Menyimpan…')
    const t = setTimeout(() => {
      const ok = saveState(state)
      setAutosaveLabel(ok ? 'Tersimpan otomatis' : 'Memori lokal penuh')
      if (!ok) {
        toast(
          'Penyimpanan lokal hampir penuh — perubahan tetap aktif di sesi ini.',
        )
      }
    }, 250)
    return () => clearTimeout(t)
  }, [state, mounted, toast])

  const theme = THEMES[state.theme]
  const themeStyle = themeVarsStyle(theme) as CSSProperties

  const switchTab = useCallback((tab: DashboardTab) => {
    setActiveTab(tab)
  }, [])

  const jumpEditorSection = useCallback((secId: string) => {
    setActiveTab('editor')
    setTimeout(() => {
      const el = document.getElementById(secId)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
  }, [])

  const jumpPreview = useCallback((secId: string) => {
    setPvMode('full')
    setActivePvSection(secId)
    requestAnimationFrame(() => {
      const wrap = pvWrapRef.current
      if (!wrap) return
      const el = wrap.querySelector<HTMLElement>(`#${secId}`)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [])

  // Scroll-spy pill aktif mengikuti section teratas di layar HP.
  useEffect(() => {
    const wrap = pvWrapRef.current
    if (!wrap || pvMode !== 'full') return
    const update = () => {
      const sections = [...wrap.querySelectorAll<HTMLElement>('[data-pv-sec]')]
      if (!sections.length) return
      const line = wrap.getBoundingClientRect().top + wrap.clientHeight * 0.35
      let current = sections[0].dataset.pvSec || 'pv-sampul'
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) {
          current = section.dataset.pvSec || current
        }
      }
      setActivePvSection(current)
    }
    update()
    wrap.addEventListener('scroll', update, { passive: true })
    return () => wrap.removeEventListener('scroll', update)
  }, [
    pvMode,
    mounted,
    activeTab,
    mobilePreviewOpen,
    state.storiesEnabled,
    state.stories.length,
    state.schedules.length,
  ])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdQuery('')
        setCmdOpen(true)
      }
      if (e.key === 'Escape') {
        if (cmdOpen) setCmdOpen(false)
        else if (albumLightboxIdx !== null) setAlbumLightboxIdx(null)
        else if (qrisLightboxOpen) setQrisLightboxOpen(false)
        else if (cropSource) setCropSource(null)
        else if (fullbleedOpen) setFullbleedOpen(false)
        else if (mobilePreviewOpen) setMobilePreviewOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [
    albumLightboxIdx,
    cmdOpen,
    cropSource,
    fullbleedOpen,
    mobilePreviewOpen,
    qrisLightboxOpen,
  ])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobilePreviewOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const anyOverlayOpen =
    mobilePreviewOpen ||
    fullbleedOpen ||
    Boolean(cropSource) ||
    qrisLightboxOpen ||
    albumLightboxIdx !== null ||
    cmdOpen

  useEffect(() => {
    if (!anyOverlayOpen) return
    const prevHtml = document.documentElement.style.overflow
    const prevBody = document.body.style.overflow
    lockPageScroll(lenisRef?.current ?? null)
    return () => {
      document.documentElement.style.overflow = prevHtml
      document.body.style.overflow = prevBody
      lenisRef?.current?.start()
    }
  }, [anyOverlayOpen, lenisRef])

  const handleRsvpSubmit = useCallback(
    (payload: RsvpSubmitPayload) => {
      setState((prev) => ({
        ...prev,
        rsvps: [{ id: uid('rsv'), ...payload }, ...prev.rsvps],
      }))
      toast(`RSVP dari ${payload.name} masuk ke Rekap RSVP ✓`)
    },
    [toast],
  )

  const handleCopyAccount = useCallback(
    (num: string) => {
      void safeCopyText(num).then((ok) =>
        toast(ok ? 'Nomor rekening disalin ✓' : 'Gagal menyalin'),
      )
    },
    [toast],
  )

  const handleDownloadIcs = useCallback(() => {
    const n = downloadIcs(state)
    toast(
      n > 0
        ? `${n} jadwal diekspor ke .ics ✓`
        : 'Belum ada jadwal aktif untuk diekspor.',
    )
  }, [state, toast])

  const handleDownloadQris = useCallback(() => {
    if (!state.qris.dataUrl) return
    if (downloadQrisImage(state)) {
      toast(
        'Mengunduh QRIS — di WhatsApp/iOS tekan & tahan gambar jika tidak otomatis.',
      )
    }
  }, [state, toast])

  const handleOpenQris = useCallback(() => {
    if (!state.qris.dataUrl) return
    setQrisLightboxOpen(true)
  }, [state.qris.dataUrl])

  const handleQrisFile = useCallback((file: File | undefined) => {
    setQrisError(null)
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      setQrisError(
        'Ukuran file melebihi batas 2 MB. Kompres atau potong screenshot QRIS terlebih dahulu.',
      )
      return
    }
    const allowed = ['image/png', 'image/jpeg', 'image/webp']
    if (file.type && !allowed.includes(file.type)) {
      setQrisError(
        `Tipe file "${file.type}" ditolak. Hanya PNG, JPEG, atau WebP yang diizinkan.`,
      )
      return
    }
    const reader = new FileReader()
    reader.onload = (ev) => {
      const buffer = ev.target?.result as ArrayBuffer
      const detected = inspectImageMagicBytes(buffer)
      if (!detected) {
        setQrisError(
          'Signature file (magic bytes) tidak cocok dengan PNG, JPEG, atau WebP asli.',
        )
        return
      }
      const blob = new Blob([buffer], { type: detected })
      const dr = new FileReader()
      dr.onload = (e2) => {
        const url = String(e2.target?.result || '')
        if (url) setCropSource(url)
      }
      dr.readAsDataURL(blob)
    }
    reader.readAsArrayBuffer(file)
  }, [])

  const handleDemoQris = useCallback(() => {
    setQrisError(null)
    const url = makeDemoQrisDataUrl(
      state.qris.label || 'a.n. Nadia Larasati · QRIS',
    )
    if (url) setCropSource(url)
  }, [state.qris.label])

  const handleRecropQris = useCallback(() => {
    const src = state.qris.origDataUrl || state.qris.dataUrl
    if (src) setCropSource(src)
  }, [state.qris.dataUrl, state.qris.origDataUrl])

  const handleApplyCrop = useCallback(
    (result: { dataUrl: string; origDataUrl: string; meta: string }) => {
      setState((prev) => ({
        ...prev,
        qris: {
          ...prev.qris,
          dataUrl: result.dataUrl,
          origDataUrl: result.origDataUrl,
          meta: result.meta,
        },
      }))
      setCropSource(null)
      toast(`QRIS diterapkan (${result.meta})`)
    },
    [toast],
  )

  const resetDemo = useCallback(() => {
    clearStoredState()
    setState(defaultState())
    setActiveTab('editor')
    toast('Data demo direset')
  }, [toast])

  const addScheduleQuick = useCallback(() => {
    setActiveTab('editor')
    setState((prev) => {
      const last = prev.schedules.at(-1)
      return {
        ...prev,
        schedules: [
          ...prev.schedules,
          {
            id: uid('sch'),
            title: 'Acara Baru',
            date: last ? last.date : '2026-11-14',
            startTime: '15:00',
            endTime: '17:00',
            untilDone: false,
            tz: last ? last.tz : 'WIB',
            venue: '',
            address: '',
            maps: '',
            note: '',
            visible: true,
          },
        ],
      }
    })
    toast('Jadwal "Acara Baru" ditambahkan ✓')
    jumpEditorSection('sec-jadwal')
  }, [toast, jumpEditorSection])

  const addStoryQuick = useCallback(() => {
    setActiveTab('editor')
    setState((prev) => ({
      ...prev,
      stories: [
        ...prev.stories,
        { id: uid('sty'), title: '', period: '', body: '', photo: '' },
      ],
    }))
    toast(`Section cerita ke-${state.stories.length + 1} ditambahkan ✓`)
    jumpEditorSection('sec-cerita')
  }, [toast, jumpEditorSection, state.stories.length])

  const readiness = useMemo(() => {
    const checks = [
      {
        label: 'Tema & Link',
        done: Boolean(state.couple.trim() && state.slug.trim()),
        tab: 'editor' as DashboardTab,
        sec: 'sec-tema',
      },
      {
        label: `Jadwal (${state.schedules.length})`,
        done: state.schedules.length >= 1,
        tab: 'editor' as DashboardTab,
        sec: 'sec-jadwal',
      },
      {
        label: `Cerita (${state.stories.length})`,
        done: state.stories.length >= 1,
        tab: 'editor' as DashboardTab,
        sec: 'sec-cerita',
      },
      {
        label: 'Rekening / QRIS',
        done: Boolean(
          (state.banks[0] && state.banks[0].num.trim()) || state.qris.dataUrl,
        ),
        tab: 'editor' as DashboardTab,
        sec: 'sec-amplop',
      },
      {
        label: 'Daftar Tamu WA',
        done: state.guests.length > 0,
        tab: 'whatsapp' as DashboardTab,
        sec: '',
      },
      {
        label: 'Album Foto QR',
        done: state.albumPhotos.length > 0,
        tab: 'album' as DashboardTab,
        sec: '',
      },
    ]
    const pct = Math.round(
      (checks.filter((c) => c.done).length / checks.length) * 100,
    )
    return { checks, pct }
  }, [state])

  const cmdItems = useMemo(() => {
    const items: Array<{ label: string; g: string; run: () => void }> = [
      {
        label: '01 · Editor Undangan',
        g: 'Tab',
        run: () => switchTab('editor'),
      },
      {
        label: '02 · Sebar WhatsApp',
        g: 'Tab',
        run: () => switchTab('whatsapp'),
      },
      { label: '03 · Rekap RSVP', g: 'Tab', run: () => switchTab('rsvp') },
      { label: '04 · Album Foto QR', g: 'Tab', run: () => switchTab('album') },
      { label: '+ Tambah Jadwal Acara', g: 'Aksi', run: addScheduleQuick },
      { label: '+ Tambah Section Cerita', g: 'Aksi', run: addStoryQuick },
      {
        label: 'Upload QRIS Pembayaran',
        g: 'Aksi',
        run: () => jumpEditorSection('sec-amplop'),
      },
      {
        label: 'Buka Preview Penuh',
        g: 'Preview',
        run: () => setFullbleedOpen(true),
      },
      {
        label: 'Mode Pratinjau: Halaman Utuh',
        g: 'Preview',
        run: () => setPvMode('full'),
      },
      {
        label: 'Mode Pratinjau: Kartu WA (OG)',
        g: 'Preview',
        run: () => setPvMode('og'),
      },
      {
        label: 'Ekspor CSV RSVP',
        g: 'Ekspor',
        run: () => {
          exportCsv(state)
          toast('CSV RSVP diunduh ✓')
        },
      },
      { label: 'Unduh Kalender .ics', g: 'Ekspor', run: handleDownloadIcs },
      {
        label: 'Unduh Kartu QR Album (.svg)',
        g: 'Ekspor',
        run: () => {
          downloadAlbumQrSvg(state)
          toast('Kartu QR Album (.svg) diunduh ✓')
        },
      },
      ...THEME_IDS.map((id) => ({
        label: `Ganti Tema → ${THEMES[id].name}`,
        g: 'Tema',
        run: () => {
          setState((prev) => ({ ...prev, theme: id }))
          toast(`Tema: ${THEMES[id].name}`)
        },
      })),
    ]
    const q = cmdQuery.toLowerCase()
    return items.filter(
      (it) =>
        !q ||
        it.label.toLowerCase().includes(q) ||
        it.g.toLowerCase().includes(q),
    )
  }, [
    cmdQuery,
    switchTab,
    addScheduleQuick,
    addStoryQuick,
    jumpEditorSection,
    handleDownloadIcs,
    state,
    toast,
  ])

  const activeAlbumPhoto =
    albumLightboxIdx !== null ? state.albumPhotos[albumLightboxIdx] : undefined

  return (
    <div className="min-h-[calc(100dvh-73px)] flex-1 flex flex-col bg-warm-ivory text-deep-charcoal">
      <div className="paper-grain" aria-hidden="true" />

      {/* STICKY HEADER */}
      <header className="lg:sticky lg:top-[73px] z-30 bg-warm-ivory/[0.92] backdrop-blur-md border-b border-hairline">
        <div className="px-4 sm:px-6 py-2 lg:py-0 lg:h-[52px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="hidden sm:inline-block font-mono text-[9px] tracking-[0.16em] uppercase px-1.5 py-0.5 border border-hairline text-warm-stone">
              Studio
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 font-mono text-[10px] text-forest pl-2 border-l border-hairline">
              <span className="w-1.5 h-1.5 rounded-full bg-forest" />
              <span>{autosaveLabel}</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setCmdQuery('')
                setCmdOpen(true)
              }}
              className="min-h-[40px] lg:min-h-0 px-3 lg:px-2.5 py-1.5 border border-hairline-strong bg-paper-low hover:border-deep-charcoal font-mono text-[10px] text-deep-charcoal flex items-center gap-1.5 transition-colors"
            >
              <span className="ms text-[14px] text-warm-stone">search</span>
              <span className="hidden sm:inline">Perintah</span>
              <kbd className="font-mono text-[9px] px-1 border border-hairline bg-warm-ivory text-warm-stone">
                ⌘K
              </kbd>
            </button>
            <button
              type="button"
              onClick={() => setFullbleedOpen(true)}
              className="hidden sm:flex min-h-[40px] lg:min-h-0 px-3 py-1.5 border border-hairline-strong bg-paper-low hover:border-deep-charcoal font-mono text-[10px] uppercase tracking-wider text-deep-charcoal items-center gap-1 transition-colors"
            >
              <span className="ms text-[14px]">open_in_full</span>
              <span>Preview Penuh</span>
            </button>
            <button
              type="button"
              onClick={() => setMobilePreviewOpen(true)}
              className="lg:hidden min-h-[40px] px-3 py-1.5 bg-terracotta hover:bg-terracotta-dark text-paper-low text-[11px] font-medium flex items-center gap-1 transition-colors"
            >
              <span className="ms text-[15px]">smartphone</span>
              <span>Pratinjau</span>
            </button>
          </div>
        </div>
        <nav
          className="lg:hidden flex overflow-x-auto no-scrollbar border-t border-hairline bg-paper-low"
          aria-label="Menu Mobile"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchTab(tab.id)}
                className={`shrink-0 min-h-[40px] px-3.5 py-2 text-[11px] font-medium border-b-2 whitespace-nowrap inline-flex items-center transition-colors ${
                  active
                    ? 'border-terracotta text-deep-charcoal'
                    : 'border-transparent text-warm-stone hover:text-deep-charcoal'
                }`}
              >
                <span
                  className={`font-mono text-[9px] mr-1 ${
                    active ? 'text-terracotta' : ''
                  }`}
                >
                  {tab.num}
                </span>
                {tab.short}
                {tab.id === 'rsvp' ? (
                  <span className="font-mono text-[9px] text-forest ml-0.5 tabular-nums">
                    {state.rsvps.length}
                  </span>
                ) : null}
              </button>
            )
          })}
        </nav>
      </header>

      <div className="flex-1 flex w-full">
        {/* ZONE 1: RAIL */}
        <aside
          data-lenis-prevent
          className="hidden lg:flex flex-col w-[248px] shrink-0 border-r border-hairline bg-paper-low/75 sticky top-[126px] h-[calc(100vh-126px)] overflow-y-auto thin-scroll"
        >
          <div>
            <nav
              className="flex flex-col border-b border-hairline"
              aria-label="Bab Studio"
            >
              {TABS.map((tab, tabIdx) => {
                const active = activeTab === tab.id
                const count =
                  tab.id === 'whatsapp'
                    ? state.guests.length
                    : tab.id === 'rsvp'
                      ? state.rsvps.length
                      : tab.id === 'album'
                        ? state.albumPhotos.length
                        : null
                return (
                  <div key={tab.id}>
                    <button
                      type="button"
                      onClick={() => switchTab(tab.id)}
                      className={`w-full flex items-center justify-between px-5 py-3.5 text-left border-l-2 transition-colors ${
                        active
                          ? 'border-l-terracotta bg-warm-ivory text-deep-charcoal'
                          : 'border-l-transparent text-warm-stone hover:text-deep-charcoal hover:bg-soft-linen/50'
                      } ${tabIdx < TABS.length ? 'border-b border-b-hairline' : ''}`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`font-mono text-[10px] ${
                            active ? 'text-terracotta' : ''
                          }`}
                        >
                          {tab.num}
                        </span>
                        <span className="text-[12px] font-medium">
                          {tab.label}
                        </span>
                      </span>
                      {count !== null ? (
                        <span
                          className={`font-mono text-[10px] tabular-nums ${
                            tab.id === 'rsvp' ? 'text-forest' : ''
                          }`}
                        >
                          {count}
                        </span>
                      ) : null}
                    </button>
                    {tab.id === 'editor' && active ? (
                      <div className="bg-warm-ivory/60 border-b border-hairline px-5 py-2.5 space-y-1.5 text-[11px]">
                        {EDITOR_SECTIONS.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => jumpEditorSection(s.id)}
                            className="flex items-center justify-between w-full text-left text-warm-stone hover:text-terracotta py-0.5 transition-colors"
                          >
                            <span>· {s.label}</span>
                            {s.badge === 'sch' ? (
                              <span className="font-mono text-[9px] text-warm-stone tabular-nums">
                                {state.schedules.length}
                              </span>
                            ) : s.badge === 'story' ? (
                              <span className="font-mono text-[9px] text-warm-stone tabular-nums">
                                {state.stories.length}
                              </span>
                            ) : null}
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                )
              })}
            </nav>
          </div>

          <div className="mt-auto">
            <div className="p-5 border-t border-hairline">
              <div className="flex items-baseline justify-between mb-2">
                <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-warm-stone">
                  Kesiapan Undangan
                </span>
                <span className="font-mono text-[11px] font-medium text-forest tabular-nums">
                  {readiness.pct}%
                </span>
              </div>
              <div className="w-full h-[2px] bg-hairline mb-3.5 overflow-hidden">
                <div
                  className="w-full h-full bg-forest origin-left transition-transform duration-300"
                  style={{ transform: `scaleX(${readiness.pct / 100})` }}
                />
              </div>
              <ul className="space-y-2 text-[11px]">
                {readiness.checks.map((c) => (
                  <li key={c.label}>
                    <button
                      type="button"
                      onClick={() => {
                        if (c.sec) jumpEditorSection(c.sec)
                        else switchTab(c.tab)
                      }}
                      className="w-full flex items-center gap-2 text-left hover:text-terracotta transition-colors"
                    >
                      <span
                        className={c.done ? 'text-forest' : 'text-warm-stone'}
                      >
                        {c.done ? '●' : '○'}
                      </span>
                      <span
                        className={
                          c.done ? 'text-deep-charcoal' : 'text-warm-stone'
                        }
                      >
                        {c.label}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 border-t border-hairline bg-warm-ivory/60">
            <button
              type="button"
              onClick={resetDemo}
              className="w-full py-2 border border-hairline bg-paper-low hover:border-terracotta hover:text-terracotta font-mono text-[10px] uppercase tracking-wider text-warm-stone transition-colors"
            >
              Reset Data Demo
            </button>
          </div>
        </aside>

        {/* ZONE 2: CENTER */}
        <main className="flex-1 min-w-0 bg-warm-ivory border-r border-hairline">
          {activeTab === 'editor' ? (
            <EditorTab
              state={state}
              setState={setState}
              toast={toast}
              jumpPreview={jumpPreview}
              onDownloadIcs={handleDownloadIcs}
              onQrisFile={handleQrisFile}
              onDemoQris={handleDemoQris}
              onRecropQris={handleRecropQris}
              qrisError={qrisError}
            />
          ) : activeTab === 'whatsapp' ? (
            <WhatsappTab state={state} setState={setState} toast={toast} />
          ) : activeTab === 'rsvp' ? (
            <RsvpTab state={state} setState={setState} toast={toast} />
          ) : (
            <AlbumTab
              state={state}
              setState={setState}
              toast={toast}
              onOpenPhoto={(idx) => setAlbumLightboxIdx(idx)}
            />
          )}
        </main>

        {/* ZONE 3: SPECIMEN PANE */}
        <aside
          data-lenis-prevent
          className={`flex-col w-full lg:w-[400px] shrink-0 px-4 py-3.5 overflow-hidden lg:sticky lg:top-[126px] lg:h-[calc(100vh-126px)] ${
            mobilePreviewOpen
              ? 'flex fixed inset-0 z-50 h-dvh top-0 bg-soft-linen lg:static lg:z-auto lg:bg-soft-linen/65 anim-fade'
              : 'hidden lg:flex lg:bg-soft-linen/65'
          }`}
        >
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-hairline shrink-0">
            <div className="inline-flex border border-hairline-strong bg-paper-low">
              <button
                type="button"
                onClick={() => setPvMode('full')}
                className={`min-h-[40px] lg:min-h-[30px] px-2.5 py-1 font-mono text-[9px] uppercase inline-flex items-center transition-colors ${
                  pvMode === 'full'
                    ? 'bg-deep-charcoal text-paper-low'
                    : 'text-warm-stone hover:text-deep-charcoal'
                }`}
              >
                Halaman Utuh
              </button>
              <button
                type="button"
                onClick={() => setPvMode('og')}
                className={`min-h-[40px] lg:min-h-[30px] px-2.5 py-1 font-mono text-[9px] uppercase inline-flex items-center transition-colors ${
                  pvMode === 'og'
                    ? 'bg-deep-charcoal text-paper-low'
                    : 'text-warm-stone hover:text-deep-charcoal'
                }`}
              >
                Kartu WA (OG)
              </button>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setFullbleedOpen(true)}
                className="min-h-[40px] lg:min-h-[30px] px-2.5 py-1 border border-hairline-strong bg-paper-low hover:border-deep-charcoal font-mono text-[9px] uppercase inline-flex items-center gap-1 transition-colors"
              >
                <span className="ms text-[13px]">open_in_full</span>
                <span>Penuh</span>
              </button>
              <button
                type="button"
                onClick={() => setMobilePreviewOpen(false)}
                aria-label="Tutup pratinjau"
                className="lg:hidden min-w-[40px] min-h-[40px] px-2.5 py-1 border border-hairline-strong bg-paper-low hover:border-terracotta hover:text-terracotta font-mono text-[12px] inline-flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>
          </div>

          <div
            className={`flex items-center gap-1 py-1.5 overflow-x-auto no-scrollbar shrink-0 ${
              pvMode === 'full' ? '' : 'hidden'
            }`}
          >
            {PV_PILLS.map((pill) => {
              const active = activePvSection === pill.id
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => jumpPreview(pill.id)}
                  className={`shrink-0 min-h-[40px] lg:min-h-[24px] px-2.5 lg:px-2 py-1 lg:py-0.5 font-mono text-[9px] inline-flex items-center transition-colors ${
                    active
                      ? 'bg-terracotta text-paper-low'
                      : 'text-warm-stone hover:text-deep-charcoal'
                  }`}
                >
                  {pill.label}
                </button>
              )
            })}
          </div>

          <div className="relative flex-1 min-h-0 flex items-center justify-center py-2.5 px-2">
            <div className="relative w-full max-w-[330px] h-full max-h-[700px] flex flex-col">
              <span className="crop-mark cm-tl" aria-hidden="true" />
              <span className="crop-mark cm-tr" aria-hidden="true" />
              <span className="crop-mark cm-bl" aria-hidden="true" />
              <span className="crop-mark cm-br" aria-hidden="true" />

              <div className="flex-1 min-h-0 flex flex-col bg-[#1C1A17] rounded-[28px] p-[6px] border border-[#3A352F] shadow-[0_18px_36px_-18px_rgba(28,26,23,0.4)] overflow-hidden">
                <div className="px-4 pt-1 pb-1 flex items-center justify-between text-[9px] font-mono text-warm-ivory/80 shrink-0">
                  <span>9:41</span>
                  <span className="w-11 h-2 bg-black/70 rounded-full" />
                  <span>5G</span>
                </div>
                <div className="bg-paper-low border-b border-hairline px-3 py-1 text-center rounded-t-[18px] shrink-0">
                  <span className="font-mono text-[9px] text-warm-stone truncate block">
                    twoofus.id/2026/{state.slug}
                  </span>
                </div>

                <div
                  ref={pvWrapRef}
                  data-lenis-prevent
                  className={`inv-scope flex-1 min-h-0 overflow-y-auto thin-scroll rounded-b-[20px] scroll-smooth ${
                    pvMode === 'full' ? '' : 'hidden'
                  }`}
                  style={themeStyle}
                >
                  <InvitationPreview
                    state={state}
                    theme={theme}
                    prefix="pv"
                    onRsvpSubmit={handleRsvpSubmit}
                    onCopyAccount={handleCopyAccount}
                    onDownloadIcs={handleDownloadIcs}
                    onOpenQris={handleOpenQris}
                    onDownloadQris={handleDownloadQris}
                  />
                </div>

                <div
                  className={`flex-1 min-h-0 rounded-b-[20px] ${
                    pvMode === 'og' ? '' : 'hidden'
                  }`}
                >
                  <OgCardPreview state={state} />
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* MODAL: CROP QRIS */}
      {cropSource ? (
        <QrisCropModal
          sourceUrl={cropSource}
          onCancel={() => setCropSource(null)}
          onApply={handleApplyCrop}
        />
      ) : null}

      {/* MODAL: FULL-BLEED PREVIEW */}
      {fullbleedOpen ? (
        <div
          ref={fullbleedDialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau Penuh Tamu"
          tabIndex={-1}
          data-lenis-prevent
          className="fixed inset-0 z-[60] bg-deep-charcoal/85 backdrop-blur-sm flex flex-col anim-fade"
        >
          <div className="min-h-14 py-2 bg-warm-ivory border-b border-hairline px-4 sm:px-6 flex items-center justify-between gap-2 shrink-0">
            <span className="font-serif italic text-lg sm:text-xl truncate">
              Two Of Us{' '}
              <span className="hidden sm:inline">· Pratinjau Tamu</span>
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <div className="hidden sm:inline-flex border border-hairline-strong">
                <button
                  type="button"
                  onClick={() => setFullbleedDevice('desktop')}
                  className={`min-h-[40px] lg:min-h-[34px] px-3 py-1 font-mono text-[9px] uppercase transition-colors inline-flex items-center ${
                    fullbleedDevice === 'desktop'
                      ? 'bg-deep-charcoal text-paper-low'
                      : 'bg-paper-low text-warm-stone hover:text-deep-charcoal'
                  }`}
                >
                  Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setFullbleedDevice('mobile')}
                  className={`min-h-[40px] lg:min-h-[34px] px-3 py-1 font-mono text-[9px] uppercase transition-colors inline-flex items-center ${
                    fullbleedDevice === 'mobile'
                      ? 'bg-deep-charcoal text-paper-low'
                      : 'bg-paper-low text-warm-stone hover:text-deep-charcoal'
                  }`}
                >
                  Mobile 390px
                </button>
              </div>
              <button
                type="button"
                onClick={() => setFullbleedOpen(false)}
                aria-label="Tutup pratinjau penuh"
                className="min-h-[40px] min-w-[40px] px-3.5 py-1 border border-hairline-strong bg-paper-low font-mono text-[10px] uppercase hover:border-terracotta hover:text-terracotta hover:bg-soft-linen transition-colors inline-flex items-center justify-center"
              >
                Tutup ✕
              </button>
            </div>
          </div>
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setFullbleedOpen(false)
            }}
            data-lenis-prevent
            className="flex-1 overflow-y-auto thin-scroll p-0 sm:p-6 flex justify-center"
          >
            <div
              className={`w-full ${
                fullbleedDevice === 'mobile' ? 'max-w-[390px]' : 'max-w-[680px]'
              } h-fit min-h-full border border-hairline-strong shadow-2xl transition-[opacity,transform] duration-200 anim-in`}
            >
              <InvitationPreview
                state={state}
                theme={theme}
                prefix="fb"
                guestOnly
                onRsvpSubmit={handleRsvpSubmit}
                onCopyAccount={handleCopyAccount}
                onDownloadIcs={handleDownloadIcs}
                onOpenQris={handleOpenQris}
                onDownloadQris={handleDownloadQris}
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* MODAL: QRIS LIGHTBOX */}
      {qrisLightboxOpen && state.qris.dataUrl ? (
        <div
          ref={qrisDialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="QRIS Pembayaran"
          tabIndex={-1}
          data-lenis-prevent
          onClick={(e) => {
            if (e.target === e.currentTarget) setQrisLightboxOpen(false)
          }}
          className="fixed inset-0 z-[80] bg-deep-charcoal/[0.92] backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 anim-fade"
        >
          <div className="w-full max-w-sm bg-paper-low border border-hairline-strong p-5 sm:p-6 text-center space-y-4 anim-zoom">
            <div className="flex items-center justify-between border-b border-hairline pb-2.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-warm-stone">
                QRIS Pembayaran
              </span>
              <button
                type="button"
                onClick={() => setQrisLightboxOpen(false)}
                aria-label="Tutup lightbox QRIS"
                className="min-w-[40px] min-h-[40px] px-2.5 py-1 border border-hairline-strong font-mono text-[12px] hover:border-terracotta hover:text-terracotta hover:bg-soft-linen transition-colors inline-flex items-center justify-center"
              >
                ✕
              </button>
            </div>
            <div className="bg-white p-5 border border-hairline flex items-center justify-center">
              <img
                src={state.qris.dataUrl}
                alt="QRIS Diperbesar"
                className="w-full max-w-[260px] aspect-square object-contain"
              />
            </div>
            <div className="space-y-1">
              <p className="text-[13px] font-medium text-deep-charcoal">
                {state.qris.label || 'QRIS Pembayaran'}
              </p>
              <p className="text-[11px] text-warm-stone">{state.qris.note}</p>
            </div>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleDownloadQris}
                className="w-full min-h-[40px] py-2.5 bg-terracotta hover:bg-terracotta-dark text-paper-low font-mono text-[10px] uppercase tracking-wider transition-colors"
              >
                Simpan Gambar QRIS
              </button>
              <p className="text-[10px] text-warm-stone leading-snug">
                Simpan gambar lalu scan dari galeri di aplikasi m-Banking /
                e-Wallet. Di WhatsApp / iOS Safari:{' '}
                <strong>tekan &amp; tahan</strong> gambar di atas.
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {/* MODAL: ALBUM LIGHTBOX */}
      {activeAlbumPhoto ? (
        <div
          ref={albumDialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Preview Foto Album"
          tabIndex={-1}
          data-lenis-prevent
          onClick={(e) => {
            if (e.target === e.currentTarget) setAlbumLightboxIdx(null)
          }}
          className="fixed inset-0 z-[80] bg-deep-charcoal/[0.92] backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 anim-fade"
        >
          <div className="w-full max-w-xl bg-paper-low border border-hairline-strong overflow-hidden anim-zoom">
            <div className="px-4 sm:px-5 py-3 bg-warm-ivory border-b border-hairline flex items-center justify-between gap-2">
              <span className="text-[12px] font-medium text-deep-charcoal truncate tabular-nums">
                {activeAlbumPhoto.guest} · {activeAlbumPhoto.sizeKb} KB
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    if (albumLightboxIdx === null) return
                    const idx = albumLightboxIdx
                    setState((prev) => ({
                      ...prev,
                      albumPhotos: prev.albumPhotos.filter((_, i) => i !== idx),
                    }))
                    setAlbumLightboxIdx(null)
                  }}
                  className="min-h-[40px] px-3 py-1 border border-terracotta/40 text-terracotta hover:bg-terracotta hover:text-paper-low font-mono text-[9px] uppercase transition-colors inline-flex items-center"
                >
                  Hapus
                </button>
                <button
                  type="button"
                  onClick={() => setAlbumLightboxIdx(null)}
                  aria-label="Tutup preview foto album"
                  className="min-w-[40px] min-h-[40px] px-2.5 py-1 border border-hairline-strong font-mono text-[12px] hover:border-terracotta hover:text-terracotta hover:bg-soft-linen transition-colors inline-flex items-center justify-center"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="bg-[#141210] flex items-center justify-center max-h-[70vh] p-2">
              <img
                src={activeAlbumPhoto.url}
                alt="Preview Foto"
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* MODAL: COMMAND PALETTE */}
      {cmdOpen ? (
        <div
          ref={commandDialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Palet Perintah"
          tabIndex={-1}
          data-lenis-prevent
          onClick={(e) => {
            if (e.target === e.currentTarget) setCmdOpen(false)
          }}
          className="fixed inset-0 z-[85] bg-deep-charcoal/55 backdrop-blur-[2px] flex items-start justify-center pt-[12vh] px-4 sm:px-6 anim-fade"
        >
          <div className="w-full max-w-lg bg-paper-low border border-hairline-strong shadow-2xl overflow-hidden anim-zoom">
            <div className="flex items-center gap-2.5 px-4 py-2.5 border-b border-hairline bg-warm-ivory focus-within:border-terracotta focus-within:shadow-[inset_0_-1px_0_0_var(--color-terracotta)] transition-colors">
              <span className="font-mono text-[11px] text-terracotta shrink-0">
                ⌘K
              </span>
              <input
                type="text"
                autoFocus
                aria-label="Cari perintah"
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Tambah jadwal, tambah cerita, QRIS, ganti tema, ekspor..."
                className="w-full min-h-[40px] bg-transparent text-[13px] text-deep-charcoal focus:outline-none focus:ring-0"
              />
              <button
                type="button"
                onClick={() => setCmdOpen(false)}
                aria-label="Tutup palet perintah"
                className="min-w-[40px] min-h-[40px] px-2 border border-hairline bg-paper-low font-mono text-[10px] text-warm-stone hover:text-deep-charcoal hover:border-deep-charcoal transition-colors inline-flex items-center justify-center shrink-0"
              >
                ESC
              </button>
            </div>
            <ul
              data-lenis-prevent
              className="max-h-[340px] overflow-y-auto thin-scroll divide-y divide-hairline"
            >
              {cmdItems.length === 0 ? (
                <li className="px-4 py-6 text-center text-[12px] text-warm-stone">
                  Tidak ada perintah yang cocok.
                </li>
              ) : (
                cmdItems.map((it) => (
                  <li key={it.label}>
                    <button
                      type="button"
                      onClick={() => {
                        setCmdOpen(false)
                        it.run()
                      }}
                      className="w-full min-h-[40px] px-4 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-soft-linen text-[12px] transition-colors"
                    >
                      <span>{it.label}</span>
                      <span className="font-mono text-[9px] uppercase text-warm-stone shrink-0">
                        {it.g}
                      </span>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      ) : null}

      {/* TOAST */}
      <div
        className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-[100] px-4 py-2 bg-deep-charcoal text-warm-ivory font-mono text-[11px] tracking-wide shadow-lg pointer-events-none transition-[opacity,transform] duration-200 whitespace-nowrap ${
          toastMsg ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}
        role="status"
        aria-live="polite"
      >
        {toastMsg || ''}
      </div>
    </div>
  )
}
