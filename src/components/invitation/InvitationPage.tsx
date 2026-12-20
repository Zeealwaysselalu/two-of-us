import { Link, useNavigate } from '@tanstack/react-router'
import { useCallback, useEffect, useRef, useState } from 'react'
import { AlbumLink } from '#/components/DemoLink'
import { InvitationPreloader } from '#/components/invitation/InvitationPreloader'
import { useAmbientAudio } from '#/hooks/useAmbientAudio'
import { useLenis, lockPageScroll, unlockPageScroll } from '#/hooks/useLenis'
import { resolveCoupleNames } from '#/lib/couple-names'
import {
  formatIndonesianDate,
  pad2,
  safeCopyText,
  slugifyCouple,
} from '#/lib/helpers'
import { downloadWeddingIcs } from '#/lib/ics'
import { INV_THEMES, THEME_KEYS } from '#/lib/themes'
import type { ThemeKey } from '#/lib/themes'

export type InvitationData = {
  slug: string
  couple: string
  dateIso: string
  location: string
  guest: string
  theme: ThemeKey
}

type Wish = {
  name: string
  status: string
  msg: string
  when: string
}

const GALLERY = [
  {
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=500&q=80',
    alt: 'Momen pasangan di taman',
    aspect: 'aspect-[3/4]',
  },
  {
    src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=500&q=80',
    alt: 'Potret pasangan berjalan bersama',
    aspect: 'aspect-[3/4]',
  },
  {
    src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=500&q=80',
    alt: 'Detail buket bunga',
    aspect: 'aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=500&q=80',
    alt: 'Cincin pernikahan',
    aspect: 'aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=500&q=80',
    alt: 'Siluet pasangan sore hari',
    aspect: 'aspect-[4/3]',
  },
  {
    src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=500&q=80',
    alt: 'Pasangan menuju hari bahagia',
    aspect: 'aspect-[4/3]',
  },
]

const INITIAL_WISHES: Wish[] = [
  {
    name: 'Anisa Putri',
    status: 'Hadir',
    msg: 'Selamat menempuh hidup baru! Semoga selalu diberikan ketenteraman dan kebahagiaan bersama.',
    when: '2 jam lalu',
  },
  {
    name: 'Dimas Pratama',
    status: 'Hadir',
    msg: 'Turut berbahagia melihat kalian berdua melangkah ke pelaminan. Sampai bertemu di acara!',
    when: '5 jam lalu',
  },
]

function themeVars(theme: ThemeKey): React.CSSProperties {
  const t = INV_THEMES[theme]
  return {
    ['--inv-bg' as string]: t.bg,
    ['--inv-surface' as string]: t.surface,
    ['--inv-surface-alt' as string]: t.surfaceAlt,
    ['--inv-ink' as string]: t.ink,
    ['--inv-muted' as string]: t.muted,
    ['--inv-accent' as string]: t.accent,
    ['--inv-accent-soft' as string]: t.accentSoft,
    ['--inv-border' as string]: t.border,
    ['--inv-btn-bg' as string]: t.btnBg,
    ['--inv-btn-text' as string]: t.btnText,
  }
}

function QrMark() {
  return (
    <svg
      className="w-24 h-24 text-deep-charcoal"
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="6" />
      <rect x="12" y="12" width="12" height="12" />
      <rect x="68" y="4" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="6" />
      <rect x="76" y="12" width="12" height="12" />
      <rect x="4" y="68" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="6" />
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
  )
}

export function InvitationPage({ data }: { data: InvitationData }) {
  const navigate = useNavigate()
  const { couple, dateIso, location, guest, theme, slug } = data
  const dateLabel = formatIndonesianDate(dateIso)
  const names = resolveCoupleNames(couple)
  const albumSlug = slugifyCouple(couple)

  const [coverHidden, setCoverHidden] = useState(false)
  const [coverExiting, setCoverExiting] = useState(false)
  const [bodyEntering, setBodyEntering] = useState(true)
  const [audioVisible, setAudioVisible] = useState(false)
  const [preloaderReplay, setPreloaderReplay] = useState(0)
  const [icsLabel, setIcsLabel] = useState('Simpan ke Kalender (.ics)')
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(
    null,
  )
  const [wishes, setWishes] = useState(INITIAL_WISHES)
  const [rsvpName, setRsvpName] = useState(guest)
  const [rsvpStatus, setRsvpStatus] = useState('Hadir')
  const [rsvpGuests, setRsvpGuests] = useState('2 Orang')
  const [rsvpMsg, setRsvpMsg] = useState('')
  const [cd, setCd] = useState({ d: '00', h: '00', m: '00', s: '00', note: '' })

  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const lastFocusRef = useRef<HTMLElement | null>(null)
  const audio = useAmbientAudio()
  const lenisRef = useLenis()

  useEffect(() => {
    if (!coverHidden || coverExiting) lockPageScroll(lenisRef.current)
    else unlockPageScroll(lenisRef.current)
    return () => unlockPageScroll(lenisRef.current)
  }, [coverHidden, coverExiting, lenisRef])

  // Cancel open timer on unmount (audio hook cleans itself up)
  useEffect(
    () => () => {
      if (openTimerRef.current) clearTimeout(openTimerRef.current)
    },
    [],
  )

  useEffect(() => {
    setRsvpName((prev) => (prev ? prev : guest))
  }, [guest])

  useEffect(() => {
    const tick = () => {
      const targetTime = new Date(`${dateIso}T08:00:00+07:00`).getTime()
      const diff = targetTime - Date.now()
      if (Number.isNaN(targetTime) || diff <= 0) {
        setCd({
          d: '00',
          h: '00',
          m: '00',
          s: '00',
          note: 'Hari bahagia sedang berlangsung atau telah terlaksana.',
        })
        return
      }
      const totalSec = Math.floor(diff / 1000)
      setCd({
        d: pad2(Math.floor(totalSec / 86400)),
        h: pad2(Math.floor((totalSec % 86400) / 3600)),
        m: pad2(Math.floor((totalSec % 3600) / 60)),
        s: pad2(totalSec % 60),
        note: '',
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [dateIso])

  useEffect(() => {
    if (!lightbox) return
    lastFocusRef.current = document.activeElement as HTMLElement | null
    requestAnimationFrame(() =>
      document.getElementById('lightbox-close-btn')?.focus(),
    )
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      lastFocusRef.current?.focus()
    }
  }, [lightbox])

  const pinCover = useCallback(() => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current)
      openTimerRef.current = null
    }
    setCoverHidden(false)
    setCoverExiting(false)
    setBodyEntering(true)
    setAudioVisible(false)
    audio.stop()
    window.scrollTo(0, 0)
  }, [audio.stop])

  const openInvitation = () => {
    if (openTimerRef.current) clearTimeout(openTimerRef.current)
    audio.start()
    setCoverExiting(true)
    requestAnimationFrame(() => setBodyEntering(false))
    openTimerRef.current = setTimeout(() => {
      openTimerRef.current = null
      setCoverHidden(true)
      setCoverExiting(false)
      setAudioVisible(true)
      window.scrollTo(0, 0)
      lenisRef.current?.scrollTo(0, { immediate: true })
      lenisRef.current?.resize()
    }, 860)
  }

  const onThemeChange = (next: ThemeKey) => {
    void navigate({
      to: '/demo/$slug',
      params: { slug },
      search: (prev) => ({ ...prev, theme: next, to: prev.to ?? guest }),
      replace: true,
    })
  }

  const copyAcc = (acc: string, btn: HTMLButtonElement) => {
    void safeCopyText(acc).then((ok) => {
      const prev = btn.textContent
      btn.textContent = ok ? 'Tersalin' : 'Salin Manual'
      setTimeout(() => {
        btn.textContent = prev || 'Salin Nomor'
      }, 1800)
    })
  }

  return (
    <div
      id="page-invitation"
      className="min-h-[100dvh] w-full inv-bg"
      style={themeVars(theme)}
    >
      <InvitationPreloader
        coupleDisplay={couple}
        dateLabel={dateLabel}
        replayToken={preloaderReplay}
        onDone={() => {
          /* cover remains pinned until open */
        }}
      />

      <div id="inv-top-bar" className="fixed top-3 inset-x-0 z-40 pointer-events-none px-3">
        <div className="max-w-md mx-auto flex items-center justify-between gap-1.5 pointer-events-auto bg-warm-ivory/92 backdrop-blur-md border border-hairline-strong rounded-full px-2.5 py-1.5 shadow-[0_8px_24px_rgba(28,26,23,0.12)] text-deep-charcoal">
          <Link
            to="/"
            id="inv-back-btn"
            className="taste-btn min-h-[34px] px-2.5 text-[11px] font-medium rounded-full hover:bg-soft-linen inline-flex items-center gap-1"
          >
            <span aria-hidden="true">←</span>
            <span>Beranda</span>
          </Link>

          <div className="flex items-center gap-1">
            <label htmlFor="inv-theme-select" className="sr-only">
              Pilih tema undangan
            </label>
            <select
              id="inv-theme-select"
              value={theme}
              onChange={(e) => onThemeChange(e.target.value as ThemeKey)}
              className="min-h-[32px] py-0.5 pl-2 pr-6 text-[11px] font-mono bg-paper-low border border-hairline rounded-full text-deep-charcoal focus:border-terracotta focus:ring-0"
            >
              {THEME_KEYS.map((k) => (
                <option key={k} value={k}>
                  {
                    {
                      botani: 'Linen Botani',
                      jawa: 'Kertas Jawa',
                      monokrom: 'Monokrom',
                      klasik: 'Surat Klasik',
                      senja: 'Pesisir Senja',
                      nusantara: 'Nusantara',
                    }[k]
                  }
                </option>
              ))}
            </select>

            <button
              id="inv-repin-cover-btn"
              type="button"
              title="Tampilkan sampul lagi"
              aria-current={!coverHidden ? 'true' : undefined}
              className={`taste-btn min-h-[44px] sm:min-h-[36px] px-2.5 text-[11px] font-mono rounded-full border hover:bg-soft-linen ${
                !coverHidden
                  ? 'border-deep-charcoal bg-soft-linen text-deep-charcoal font-semibold'
                  : 'border-hairline bg-paper-low'
              }`}
              onClick={pinCover}
            >
              Sampul
            </button>
            <button
              id="inv-replay-intro-btn"
              type="button"
              title="Putar ulang intro nama pasangan"
              className="taste-btn min-h-[44px] sm:min-h-[36px] px-2.5 text-[11px] font-mono rounded-full border border-hairline bg-paper-low hover:bg-soft-linen"
              onClick={() => {
                pinCover()
                setPreloaderReplay((n) => n + 1)
              }}
            >
              Intro
            </button>
          </div>
        </div>
      </div>

      <section
        id="inv-cover"
        className={`fixed inset-0 z-30 min-h-dvh w-full inv-bg flex flex-col items-center justify-center px-5 pb-[env(safe-area-inset-bottom)] ${
          coverHidden ? 'hidden' : ''
        } ${coverExiting ? 'is-exiting' : ''}`}
      >
        <div className="w-full max-w-md min-h-0 flex-1 flex flex-col items-center text-center border-x inv-border px-6 py-10 gap-6">
          <div className="my-auto flex flex-col items-center gap-3">
            <svg
              className="w-12 h-12 inv-accent-soft"
              viewBox="0 0 64 64"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M32 56V12" />
              <path d="M32 44C23 43 18 37 18 29C25 29 31 35 32 44Z" />
              <path d="M32 34C41 33 46 27 46 19C39 19 33 25 32 34Z" />
              <circle cx="32" cy="8" r="1.5" />
            </svg>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] inv-accent-soft">
              THE WEDDING OF
            </p>
          </div>

          <div className="shrink-0 space-y-2">
            <h1
              id="inv-cover-couple"
              className="font-script text-[3.4rem] leading-tight inv-ink"
            >
              {couple}
            </h1>
            <p
              id="inv-cover-date"
              className="font-mono text-xs uppercase tracking-[0.16em] inv-muted"
            >
              {dateLabel}
            </p>
          </div>

          <div className="my-auto w-full space-y-4">
            <div className="inv-surface inv-ink border border-current/15 rounded p-4 space-y-1">
              <p className="text-[11px] inv-muted">
                Kepada Yth. Bapak/Ibu/Saudara/i
              </p>
              <p id="inv-cover-guest" className="text-base font-semibold inv-ink">
                {guest}
              </p>
            </div>

            <button
              id="inv-open-btn"
              type="button"
              className="taste-btn w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 text-sm font-medium rounded inv-btn hover:opacity-90"
              onClick={openInvitation}
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                drafts
              </span>
              <span>Buka Undangan</span>
            </button>
          </div>
        </div>
      </section>

      <div
        id="inv-body"
        aria-hidden={!coverHidden}
        inert={!coverHidden}
        className={`max-w-md mx-auto min-h-[100dvh] border-x inv-border pt-16 pb-20 ${
          bodyEntering ? 'is-entering' : ''
        }`}
      >
        <section
          id="inv-quote"
          className="px-6 py-14 border-b inv-border text-center space-y-6"
        >
          <svg
            className="w-8 h-8 mx-auto inv-accent-soft"
            viewBox="0 0 40 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 34V8" />
            <path d="M20 25C14 24 11 20 11 15C16 15 19 19 20 25Z" />
            <path d="M20 19C26 18 29 14 29 9C24 9 21 13 20 19Z" />
          </svg>

          <blockquote className="font-serif text-xl italic leading-relaxed inv-ink">
            “Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu
            pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram di
            sampingnya.”
          </blockquote>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] inv-muted">
            QS. AR-RUM : 21
          </p>

          <div className="grid grid-cols-4 gap-2 pt-2">
            {(
              [
                ['inv-cd-days', cd.d, 'Hari'],
                ['inv-cd-hours', cd.h, 'Jam'],
                ['inv-cd-mins', cd.m, 'Menit'],
                ['inv-cd-secs', cd.s, 'Detik'],
              ] as const
            ).map(([id, val, label]) => (
              <div key={id} className="inv-surface border inv-border rounded py-3 px-1">
                <span
                  id={id}
                  className={`block font-mono text-xl font-medium tabular-nums ${
                    id === 'inv-cd-secs' ? 'inv-accent' : 'inv-ink'
                  }`}
                >
                  {val}
                </span>
                <span className="block text-[11px] inv-muted mt-0.5">{label}</span>
              </div>
            ))}
          </div>
          <p
            id="inv-cd-note"
            className={`font-mono text-[11px] inv-muted ${cd.note ? '' : 'hidden'}`}
          >
            {cd.note}
          </p>

          <button
            id="inv-save-ics-btn"
            type="button"
            className="taste-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-5 text-xs font-medium rounded border inv-border inv-surface inv-ink hover:opacity-85"
            onClick={() => {
              try {
                downloadWeddingIcs({ couple, dateIso, location })
                setIcsLabel('File Kalender Diunduh')
                setTimeout(() => setIcsLabel('Simpan ke Kalender (.ics)'), 2200)
              } catch (err) {
                console.error('ICS export failed:', err)
              }
            }}
          >
            <span
              className="material-symbols-outlined text-base inv-accent-soft"
              aria-hidden="true"
            >
              calendar_today
            </span>
            <span id="inv-save-ics-label">{icsLabel}</span>
          </button>
        </section>

        <section className="px-6 py-14 border-b inv-border text-center space-y-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] inv-accent-soft">
              MEMPELAI
            </p>
            <h2 className="font-serif text-3xl inv-ink mt-1">Dua Hati yang Bertaut</h2>
          </div>

          <article className="inv-surface-alt border inv-border rounded p-6 flex flex-col items-center gap-4">
            <div className="w-40 aspect-[3/4] rounded-t-full overflow-hidden border inv-border inv-surface">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=420&q=80"
                alt="Potret mempelai wanita"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-1">
              <h3 id="inv-bride-name" className="font-serif text-2xl font-medium inv-ink">
                {names.bride}
              </h3>
              <p className="text-xs inv-muted">
                Putri pertama dari Bapak Hendra Wijaya &amp; Ibu Ratna Dewi
              </p>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block pt-1 font-mono text-[11px] inv-accent hover:underline"
              >
                @nadialarasati
              </a>
            </div>
          </article>

          <span className="block font-script text-4xl inv-accent-soft" aria-hidden="true">
            &amp;
          </span>

          <article className="inv-surface-alt border inv-border rounded p-6 flex flex-col items-center gap-4">
            <div className="w-40 aspect-[3/4] rounded-t-full overflow-hidden border inv-border inv-surface">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=420&q=80"
                alt="Potret mempelai pria"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-1">
              <h3 id="inv-groom-name" className="font-serif text-2xl font-medium inv-ink">
                {names.groom}
              </h3>
              <p className="text-xs inv-muted">
                Putra kedua dari Bapak Suryadi &amp; Ibu Lestari
              </p>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block pt-1 font-mono text-[11px] inv-accent hover:underline"
              >
                @rakapratama
              </a>
            </div>
          </article>
        </section>

        <section className="px-6 py-14 border-b inv-border space-y-6">
          <div className="text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] inv-accent-soft">
              WAKTU &amp; TEMPAT
            </p>
            <h2 className="font-serif text-3xl inv-ink mt-1">Rangkaian Acara</h2>
          </div>

          <article className="inv-surface border inv-border rounded p-6 text-center space-y-3">
            <h3 className="font-script text-4xl inv-ink">Akad Nikah</h3>
            <div className="w-10 h-px border-t inv-border mx-auto" />
            <p className="inv-event-date text-sm inv-ink">{dateLabel}</p>
            <p className="font-mono text-xs inv-accent tabular-nums">08.00 – 10.00 WIB</p>
            <p className="text-xs inv-muted">Masjid Agung Al-Azhar, Jakarta Selatan</p>
            <a
              href="https://maps.google.com/?q=Masjid+Agung+Al-Azhar+Jakarta+Selatan"
              target="_blank"
              rel="noopener noreferrer"
              className="taste-btn inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 text-xs font-medium rounded border inv-border inv-bg inv-ink hover:opacity-85"
            >
              <span
                className="material-symbols-outlined text-base inv-accent-soft"
                aria-hidden="true"
              >
                location_on
              </span>
              <span>Buka Google Maps</span>
            </a>
          </article>

          <article className="inv-surface border inv-border rounded p-6 text-center space-y-3">
            <h3 className="font-script text-4xl inv-ink">Resepsi</h3>
            <div className="w-10 h-px border-t inv-border mx-auto" />
            <p className="inv-event-date text-sm inv-ink">{dateLabel}</p>
            <p className="font-mono text-xs inv-accent tabular-nums">11.00 – 14.00 WIB</p>
            <p id="inv-event-location" className="text-xs inv-muted">
              {location}
            </p>
            <a
              id="inv-event-maps-link"
              href={`https://maps.google.com/?q=${encodeURIComponent(location)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="taste-btn inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 text-xs font-medium rounded border inv-border inv-bg inv-ink hover:opacity-85"
            >
              <span
                className="material-symbols-outlined text-base inv-accent-soft"
                aria-hidden="true"
              >
                location_on
              </span>
              <span>Buka Google Maps</span>
            </a>
          </article>
        </section>

        <section className="px-6 py-14 border-b inv-border space-y-6">
          <div className="text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] inv-accent-soft">
              CERITA KAMI
            </p>
            <h2 className="font-script text-4xl inv-ink mt-1">Kisah Singkat</h2>
          </div>
          <div className="border-l inv-border ml-2 pl-5 space-y-6">
            {[
              [
                '2021',
                'Pertama Bertemu',
                'Berawal dari proyek pameran desain di Jakarta Selatan, percakapan singkat tentang kopi membawa kami pada pertemuan berikutnya.',
                'bg-forest',
              ],
              [
                '2024',
                'Menjalin Komitmen',
                'Setelah tiga tahun saling bertumbuh, kami memutuskan melangkah lebih serius dan mempertemukan kedua keluarga besar.',
                'bg-forest',
              ],
              [
                '2026',
                'Menuju Hari Bahagia',
                'Dengan penuh rasa syukur, kami mengundang Anda menjadi saksi awal babak baru kehidupan kami berdua.',
                'bg-terracotta',
              ],
            ].map(([y, t, d, dot]) => (
              <div key={y} className="relative">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${dot} absolute -left-[25px] top-1`}
                />
                <span className="font-mono text-[11px] inv-accent">{y}</span>
                <h3 className="font-serif text-xl font-medium inv-ink">{t}</h3>
                <p className="text-xs inv-muted leading-relaxed mt-1">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 py-14 border-b inv-border space-y-6">
          <div className="text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] inv-accent-soft">
              MOMEN
            </p>
            <h2 className="font-serif text-3xl inv-ink mt-1">Galeri Foto</h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {GALLERY.map((g, i) => (
              <button
                key={g.src}
                type="button"
                aria-label={`Perbesar foto momen ${i + 1}`}
                className={`inv-gallery-item ${g.aspect} rounded overflow-hidden border inv-border inv-surface-alt`}
                onClick={() => setLightbox({ src: g.src, alt: g.alt })}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </button>
            ))}
          </div>
        </section>

        <section id="inv-album-qr" className="px-6 py-14 border-b inv-border">
          <div className="inv-surface border inv-border rounded p-6 text-center space-y-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] inv-accent-soft">
              <span className="material-symbols-outlined text-sm" aria-hidden="true">
                qr_code_2
              </span>
              <span>ALBUM FOTO TAMU</span>
            </span>
            <h2 className="font-script text-4xl inv-ink">Abadikan Momen Bersama</h2>
            <p className="text-xs inv-muted leading-relaxed">
              Punya foto bareng saat sesi acara? Scan kode QR di bawah atau buka
              tautan album bersama untuk mengunggah dan melihat seluruh foto dari
              tamu lain.
            </p>
            <div className="inline-block bg-white p-3 border inv-border rounded-sm mx-auto">
              <QrMark />
            </div>
            <p id="inv-album-link-preview" className="font-mono text-[11px] inv-accent">
              twoofus.id/{albumSlug}/album
            </p>
            <AlbumLink
              couple={couple}
              dateIso={dateIso}
              location={location}
              id="inv-open-album-btn"
              className="taste-btn w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 text-xs font-medium rounded inv-btn hover:opacity-90"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                add_a_photo
              </span>
              <span>Foto Bareng &amp; Buka Album Bersama →</span>
            </AlbumLink>
          </div>
        </section>

        <section className="px-6 py-14 border-b inv-border space-y-5">
          <div className="text-center space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] inv-accent-soft">
              TANDA KASIH
            </p>
            <h2 className="font-script text-4xl inv-ink">Amplop Digital</h2>
            <p className="text-xs inv-muted leading-relaxed">
              Doa restu dan kehadiran Anda merupakan karunia terindah bagi kami.
            </p>
          </div>

          {(
            [
              ['Bank BCA', '5420 8819 20', 'a.n. Nadia Larasati', '5420881920'],
              ['Bank Mandiri', '1240 0091 7742 1', 'a.n. Raka Pratama', '1240009177421'],
            ] as const
          ).map(([bank, num, an, raw]) => (
            <article
              key={bank}
              className="inv-surface border inv-border rounded p-4 space-y-3"
            >
              <div className="flex items-center justify-between pb-2 border-b inv-border">
                <span className="text-sm font-semibold inv-ink">{bank}</span>
                <span className="font-mono text-[11px] inv-accent-soft">TRANSFER</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-sm font-medium inv-ink tabular-nums">
                    {num}
                  </p>
                  <p className="text-xs inv-muted">{an}</p>
                </div>
                <button
                  type="button"
                  data-copy-acc={raw}
                  className="inv-copy-acc taste-btn min-h-[38px] px-3 text-xs font-medium rounded border inv-border inv-bg inv-ink"
                  onClick={(e) => copyAcc(raw, e.currentTarget)}
                >
                  Salin Nomor
                </button>
              </div>
            </article>
          ))}

          <details className="group inv-surface-alt border inv-border rounded p-4">
            <summary className="flex items-center justify-between cursor-pointer list-none text-xs font-semibold inv-ink">
              <span>Kirim Kado Fisik</span>
              <span className="font-mono text-base inv-muted group-open:rotate-45 transition-transform">
                +
              </span>
            </summary>
            <p className="mt-3 pt-3 border-t inv-border text-xs inv-muted leading-relaxed">
              Jl. Kemang Timur No. 28, Kel. Bangka, Kec. Mampang Prapatan, Jakarta
              Selatan 12730
            </p>
          </details>
        </section>

        <section className="px-6 py-14 border-b inv-border space-y-6">
          <div className="text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] inv-accent-soft">
              KONFIRMASI KEHADIRAN
            </p>
            <h2 className="font-script text-4xl inv-ink mt-1">RSVP &amp; Ucapan</h2>
          </div>

          <form
            id="inv-rsvp-form"
            className="inv-surface-alt border inv-border rounded p-5 space-y-4"
            onSubmit={(e) => {
              e.preventDefault()
              const name = rsvpName.trim()
              const msg = rsvpMsg.trim()
              if (!name || !msg) return
              setWishes((list) => [
                { name, status: rsvpStatus, msg, when: 'Baru saja' },
                ...list,
              ])
              setRsvpMsg('')
              setRsvpStatus('Hadir')
              setRsvpGuests('2 Orang')
            }}
          >
            <div>
              <label
                htmlFor="inv-rsvp-name"
                className="block text-xs font-medium inv-ink mb-1"
              >
                Nama Anda
              </label>
              <input
                id="inv-rsvp-name"
                type="text"
                required
                value={rsvpName}
                onChange={(e) => setRsvpName(e.target.value)}
                placeholder="Tulis nama lengkap Anda"
                className="w-full min-h-[42px] px-3 py-2 text-sm rounded border inv-border inv-surface inv-ink"
              />
            </div>

            <div>
              <span className="block text-xs font-medium inv-ink mb-1.5">
                Status Kehadiran
              </span>
              <div className="grid grid-cols-2 gap-2">
                {(['Hadir', 'Belum Bisa Hadir'] as const).map((s) => (
                  <label key={s} className="cursor-pointer">
                    <input
                      type="radio"
                      name="inv_status"
                      value={s}
                      checked={rsvpStatus === s}
                      onChange={() => setRsvpStatus(s)}
                      className="sr-only peer"
                    />
                    <span className="block text-center py-2.5 px-2 text-xs font-medium rounded border inv-border inv-surface inv-ink peer-checked:bg-deep-charcoal peer-checked:text-warm-ivory peer-checked:border-deep-charcoal">
                      {s}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div
              id="inv-rsvp-guests-wrap"
              className={rsvpStatus === 'Hadir' ? '' : 'hidden'}
            >
              <label
                htmlFor="inv-rsvp-guests"
                className="block text-xs font-medium inv-ink mb-1"
              >
                Jumlah Tamu
              </label>
              <select
                id="inv-rsvp-guests"
                value={rsvpGuests}
                onChange={(e) => setRsvpGuests(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 text-sm rounded border inv-border inv-surface inv-ink"
              >
                <option value="1 Orang">1 Orang</option>
                <option value="2 Orang">2 Orang</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="inv-rsvp-msg"
                className="block text-xs font-medium inv-ink mb-1"
              >
                Ucapan &amp; Doa Restu
              </label>
              <textarea
                id="inv-rsvp-msg"
                rows={3}
                required
                value={rsvpMsg}
                onChange={(e) => setRsvpMsg(e.target.value)}
                placeholder="Sampaikan doa terbaik untuk kedua mempelai..."
                className="w-full px-3 py-2 text-sm rounded border inv-border inv-surface inv-ink"
              />
            </div>

            <button
              type="submit"
              className="taste-btn w-full min-h-[46px] text-xs font-medium rounded inv-btn hover:opacity-90"
            >
              Kirim Ucapan
            </button>
          </form>

          <div id="inv-wishes-list" className="border-t inv-border divide-y inv-border">
            {wishes.map((w) => (
              <article
                key={`${w.name}-${w.when}-${w.msg.slice(0, 12)}`}
                className="anim-in py-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <strong className="text-xs font-semibold inv-ink">{w.name}</strong>
                    <span
                      className={
                        w.status === 'Hadir'
                          ? 'px-2 py-0.5 font-mono text-[11px] rounded-full bg-forest/15 text-forest'
                          : 'px-2 py-0.5 font-mono text-[11px] rounded-full inv-surface-alt inv-muted'
                      }
                    >
                      {w.status}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] inv-muted">{w.when}</span>
                </div>
                <p className="text-xs inv-muted leading-relaxed">{w.msg}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="px-6 py-14 text-center space-y-4">
          <p className="text-xs inv-muted leading-relaxed">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
            Bapak/Ibu/Saudara/i berkenan hadir.
          </p>
          <p id="inv-footer-couple" className="font-script text-5xl inv-ink">
            {couple}
          </p>
          <div className="w-10 h-px border-t inv-border mx-auto" />
          <p className="font-mono text-[11px] inv-muted">Dibuat dengan Two Of Us</p>
        </footer>
      </div>

      <div
        id="inv-audio-anchor"
        className={`${audioVisible ? '' : 'hidden '}fixed bottom-5 inset-x-0 pointer-events-none z-40`}
      >
        <div className="max-w-md mx-auto flex justify-end px-5">
          <button
            id="inv-audio-btn"
            type="button"
            aria-label="Putar atau jeda musik latar"
            aria-pressed={audio.playing}
            className="taste-btn pointer-events-auto w-12 h-12 rounded-full inv-btn border inv-border flex items-center justify-center hover:opacity-90 shadow-md"
            onClick={audio.toggle}
          >
            <span id="inv-audio-icon" className="material-symbols-outlined text-xl">
              {audio.playing ? 'pause' : 'play_arrow'}
            </span>
          </button>
        </div>
      </div>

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
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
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
