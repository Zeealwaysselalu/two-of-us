import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import { AlbumLink, DemoLink } from '#/components/DemoLink'
import {
  formatIndonesianDate,
  safeCopyText,
  slugifyCouple,
} from '#/lib/helpers'
import { downloadQrCardSvg } from '#/lib/qr-card'
import {
  APP_TAB_LABEL,
  APP_TAB_META,
  APP_TAB_ORDER,
  THEME_CHIPS,
  WA_GUESTS,
} from '#/lib/studio-state'
import type { AppTab, StudioState } from '#/lib/studio-state'
import { INV_THEMES } from '#/lib/themes'

type Props = {
  state: StudioState
  setState: React.Dispatch<React.SetStateAction<StudioState>>
  activeTab: AppTab
  landing?: boolean
  onTabChange?: (tab: AppTab) => void
}

const TAB_LABEL = APP_TAB_LABEL

function QrMark() {
  return (
    <svg
      className="w-24 h-24 text-deep-charcoal"
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-label="Kode QR Album Foto Bersama"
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
  )
}

export function StudioWorkspace({
  state,
  setState,
  activeTab,
  landing,
  onTabChange,
}: Props) {
  const [phoneTab, setPhoneTab] = useState<'sampul' | 'rsvp'>('sampul')
  const [phoneOpen, setPhoneOpen] = useState(false)
  const [copyUrlLabel, setCopyUrlLabel] = useState('Salin Link')
  const [copyAlbumLabel, setCopyAlbumLabel] = useState('Salin')
  const [waFeedback, setWaFeedback] = useState('')

  const slug = slugifyCouple(state.couple)
  const formattedDate = formatIndonesianDate(state.dateIso)
  const encodedGuest = encodeURIComponent(
    state.guest || 'Tamu Undangan',
  ).replace(/%20/g, '+')
  const themeObj = INV_THEMES[state.theme]
  const waGuestName = state.waGuest || state.guest
  const waEncoded = encodeURIComponent(waGuestName).replace(/%20/g, '+')
  const meta = APP_TAB_META[activeTab]
  const activeIdx = APP_TAB_ORDER.indexOf(activeTab)
  const prevTab = activeIdx > 0 ? APP_TAB_ORDER[activeIdx - 1] : null

  function togglePhone() {
    if (phoneOpen) {
      setPhoneOpen(false)
      return
    }
    setPhoneOpen(true)
    // mobile: panel is long, bring the phone preview into view instead of leaving it below the fold
    requestAnimationFrame(() => {
      const reduce = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      document.getElementById('studio-phone-pane')?.scrollIntoView({
        block: 'start',
        behavior: reduce ? 'auto' : 'smooth',
      })
    })
  }

  const previewBtn = (
    <button
      id="studio-mobile-preview-btn"
      type="button"
      aria-expanded={phoneOpen}
      className="lg:hidden min-h-[44px] px-2.5 text-[11px] font-medium rounded border border-hairline-strong bg-warm-ivory text-deep-charcoal"
      onClick={togglePhone}
    >
      {phoneOpen ? 'Tutup Pratinjau' : 'Pratinjau HP'}
    </button>
  )

  const tabGroup = (
    <div
      className="inline-flex bg-warm-ivory border border-hairline rounded p-0.5"
      role="group"
      aria-label="Menu ruang kerja Two Of Us"
    >
      <span
        data-app-tab={activeTab}
        aria-current="page"
        className="app-tab justify-center whitespace-nowrap min-h-[44px] sm:min-h-[40px] px-3 text-[11px] sm:text-xs font-medium rounded-sm inline-flex items-center bg-deep-charcoal text-warm-ivory"
      >
        <span className="font-mono text-[11px] mr-1 hidden sm:inline text-warm-ivory/80">
          {String(APP_TAB_ORDER.indexOf(activeTab) + 1).padStart(2, '0')}
        </span>
        {TAB_LABEL[activeTab]}
      </span>
    </div>
  )

  return (
    <div id="studio-workspace-root" className="relative">
      {landing && (
        <div
          aria-hidden="true"
          className="absolute inset-x-4 -bottom-2 h-2 rounded-b-lg border border-t-0 border-hairline bg-paper-low"
        />
      )}

      <div
        id="studio-app-window"
        className={`relative border bg-paper-low overflow-hidden rounded-lg ${
          landing
            ? 'border-hairline-strong shadow-[0_24px_60px_-32px_rgba(28,26,23,0.16)]'
            : 'border-hairline'
        }`}
      >
        {landing && (
          <div className="bg-soft-linen/90 border-b border-hairline px-4 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              </div>
              <span className="font-mono text-[11px] text-warm-stone border-l border-hairline pl-3">
                studio.twoofus.id /{' '}
                <strong
                  id="app-chrome-slug"
                  className="font-medium text-deep-charcoal"
                >
                  {slug}
                </strong>
              </span>
            </div>

            <div className="flex flex-col gap-2 w-full sm:w-auto sm:flex-row sm:items-center sm:gap-3">
              {tabGroup}
              {previewBtn}
              <span
                id="studio-step-counter"
                className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-widest text-terracotta tabular-nums"
              >
                {meta.step}
              </span>
            </div>
          </div>
        )}

        {!landing && (
          <div className="border-b border-hairline px-4 sm:px-5 py-3 flex items-center justify-between gap-2.5">
            <div className="flex items-baseline gap-2.5 min-w-0">
              <span
                id="studio-step-counter"
                className="font-mono text-[11px] uppercase tracking-widest text-terracotta tabular-nums shrink-0"
              >
                {meta.step}
              </span>
              <h2
                aria-live="polite"
                className="font-serif text-xl leading-none text-deep-charcoal truncate"
              >
                {TAB_LABEL[activeTab]}
              </h2>
            </div>
            {previewBtn}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-5 sm:p-6 lg:border-r border-hairline flex flex-col justify-between min-h-[450px]">
            <div key={activeTab} className="anim-fade">
              {activeTab === 'editor' && (
                <div id="app-panel-editor" className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="studio-couple"
                        className="block font-mono text-[11px] uppercase tracking-wider text-warm-stone mb-1"
                      >
                        Nama Mempelai
                      </label>
                      <input
                        id="studio-couple"
                        type="text"
                        maxLength={32}
                        value={state.couple}
                        onChange={(e) =>
                          setState((s) => ({
                            ...s,
                            couple: e.target.value,
                          }))
                        }
                        onBlur={(e) =>
                          setState((s) => ({
                            ...s,
                            couple: e.target.value.trim() || 'Nadia & Raka',
                          }))
                        }
                        className="w-full min-h-[42px] px-3 py-2 text-sm bg-warm-ivory border border-hairline-strong rounded text-deep-charcoal focus:border-terracotta focus:ring-1 focus:ring-terracotta"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="studio-date"
                        className="block font-mono text-[11px] uppercase tracking-wider text-warm-stone mb-1"
                      >
                        Tanggal Acara
                      </label>
                      <input
                        id="studio-date"
                        type="date"
                        value={state.dateIso}
                        onChange={(e) => {
                          if (e.target.value) {
                            setState((s) => ({ ...s, dateIso: e.target.value }))
                          }
                        }}
                        className="w-full min-h-[42px] px-3 py-2 text-sm bg-warm-ivory border border-hairline-strong rounded text-deep-charcoal focus:border-terracotta focus:ring-1 focus:ring-terracotta"
                      />
                      <p className="mt-1.5 text-[11px] text-warm-stone leading-snug">
                        Format tampilan di undangan: hari, tanggal bulan tahun
                        (contoh: Sabtu, 14 November 2026).
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="studio-location"
                        className="block font-mono text-[11px] uppercase tracking-wider text-warm-stone mb-1"
                      >
                        Lokasi Singkat
                      </label>
                      <input
                        id="studio-location"
                        type="text"
                        maxLength={44}
                        value={state.location}
                        onChange={(e) =>
                          setState((s) => ({
                            ...s,
                            location: e.target.value,
                          }))
                        }
                        onBlur={(e) =>
                          setState((s) => ({
                            ...s,
                            location:
                              e.target.value.trim() ||
                              'Plataran Senayan, Jakarta',
                          }))
                        }
                        className="w-full min-h-[42px] px-3 py-2 text-sm bg-warm-ivory border border-hairline-strong rounded text-deep-charcoal focus:border-terracotta focus:ring-1 focus:ring-terracotta"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="studio-guest"
                        className="block font-mono text-[11px] uppercase tracking-wider text-warm-stone mb-1"
                      >
                        Nama Tamu (Contoh)
                      </label>
                      <input
                        id="studio-guest"
                        type="text"
                        maxLength={36}
                        value={state.guest}
                        onChange={(e) =>
                          setState((s) => ({
                            ...s,
                            guest: e.target.value,
                          }))
                        }
                        onBlur={(e) =>
                          setState((s) => ({
                            ...s,
                            guest: e.target.value.trim() || 'Tamu Undangan',
                          }))
                        }
                        className="w-full min-h-[42px] px-3 py-2 text-sm bg-warm-ivory border border-hairline-strong rounded text-deep-charcoal focus:border-terracotta focus:ring-1 focus:ring-terracotta"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-warm-stone mb-2">
                      Pilih Tema Kertas
                    </span>
                    <div
                      className="grid grid-cols-2 sm:grid-cols-3 gap-2"
                      role="radiogroup"
                      aria-label="Pilih tema undangan"
                    >
                      {THEME_CHIPS.map((chip) => {
                        const on = state.theme === chip.key
                        return (
                          <button
                            key={chip.key}
                            type="button"
                            data-studio-theme={chip.key}
                            className={`studio-theme-chip taste-btn min-h-[40px] px-3 py-2 text-left rounded border text-xs font-medium flex items-center gap-2 ${
                              on
                                ? 'border-terracotta bg-warm-ivory text-deep-charcoal'
                                : 'border-hairline bg-paper-low text-warm-stone hover:text-deep-charcoal'
                            }`}
                            onClick={() =>
                              setState((s) => ({ ...s, theme: chip.key }))
                            }
                          >
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: chip.swatch }}
                            />
                            <span className="truncate">{chip.label}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-hairline space-y-2">
                    <div className="flex items-center justify-between gap-2 bg-warm-ivory border border-hairline rounded px-3 py-2">
                      <span
                        id="studio-url-display"
                        className="font-mono text-xs text-deep-charcoal truncate"
                      >
                        {`twoofus.id/${slug}?to=${encodedGuest}`}
                      </span>
                      <button
                        id="studio-copy-url"
                        type="button"
                        className="taste-btn shrink-0 min-h-[32px] px-3 text-[11px] font-medium bg-deep-charcoal text-warm-ivory rounded hover:bg-terracotta"
                        onClick={() => {
                          void safeCopyText(
                            `https://twoofus.id/${slug}?to=${encodedGuest}`,
                          ).then((ok) => {
                            setCopyUrlLabel(ok ? 'Tersalin' : 'Salin Manual')
                            setTimeout(
                              () => setCopyUrlLabel('Salin Link'),
                              1800,
                            )
                          })
                        }}
                      >
                        {copyUrlLabel}
                      </button>
                    </div>
                    <p className="text-[11px] text-warm-stone leading-snug">
                      Nama di URL ?to= adalah nama tamu yang disapa di undangan.
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] text-warm-stone">
                        Ubah data di atas, lalu uji tampilan penuhnya.
                      </span>
                      <DemoLink
                        couple={state.couple}
                        theme={state.theme}
                        guest={state.guest}
                        dateIso={state.dateIso}
                        location={state.location}
                        id="studio-open-demo"
                        className="font-mono text-xs text-terracotta hover:underline underline-offset-4"
                      >
                        Buka Halaman Demo Undangan →
                      </DemoLink>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'whatsapp' && (
                <div id="app-panel-whatsapp" className="space-y-4">
                  <div className="flex items-center justify-between border-b border-hairline pb-3">
                    <div>
                      <h3 className="text-sm font-semibold text-deep-charcoal">
                        Generator Pesan WhatsApp Personal
                      </h3>
                      <p className="text-xs text-warm-stone mt-0.5">
                        Pilih tamu di bawah, link personal `?to=` otomatis
                        tersisip.
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-forest bg-forest/10 px-2 py-0.5 rounded">
                      SIAP KIRIM
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {WA_GUESTS.map((g) => {
                      const on = state.waGuest === g
                      return (
                        <button
                          key={g}
                          type="button"
                          data-wa-guest={g}
                          className={`wa-guest-pill taste-btn min-h-[34px] px-3 text-xs font-medium rounded border ${
                            on
                              ? 'border-deep-charcoal bg-deep-charcoal text-warm-ivory'
                              : 'border-hairline bg-warm-ivory text-warm-stone hover:text-deep-charcoal'
                          }`}
                          onClick={() =>
                            setState((s) => ({ ...s, waGuest: g }))
                          }
                        >
                          {g}
                        </button>
                      )
                    })}
                  </div>

                  <div
                    id="wa-message-box"
                    className="bg-warm-ivory border border-hairline rounded p-4 text-xs leading-relaxed text-deep-charcoal space-y-2 font-sans"
                  >
                    <p>
                      Kepada Yth.{' '}
                      <strong id="wa-preview-guest">{waGuestName}</strong>,
                    </p>
                    <p>
                      Tanpa mengurangi rasa hormat, kami bermaksud mengundang
                      Bapak/Ibu/Saudara/i untuk hadir pada acara pernikahan{' '}
                      <strong id="wa-preview-couple">{state.couple}</strong> (
                      <span id="wa-preview-date">{formattedDate}</span>).
                    </p>
                    <p
                      className="font-mono text-[11px] text-terracotta break-all"
                      id="wa-preview-link"
                    >
                      {`https://twoofus.id/${slug}?to=${waEncoded}`}
                    </p>
                    <p>
                      Merupakan suatu kehormatan apabila berkenan hadir dan
                      memberikan doa restu.
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span
                      id="wa-copy-feedback"
                      className="font-mono text-[11px] text-forest"
                    >
                      {waFeedback}
                    </span>
                    <button
                      id="wa-copy-msg-btn"
                      type="button"
                      className="taste-btn min-h-[40px] px-4 text-xs font-medium bg-deep-charcoal text-warm-ivory rounded hover:bg-terracotta"
                      onClick={() => {
                        const msg = `Kepada Yth. ${waGuestName},\n\nTanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i pada pernikahan ${state.couple} (${formattedDate}).\n\nBuka undangan:\nhttps://twoofus.id/${slug}?to=${waEncoded}`
                        void safeCopyText(msg).then((ok) => {
                          setWaFeedback(
                            ok
                              ? 'Pesan WhatsApp tersalin.'
                              : 'Gagal menyalin otomatis.',
                          )
                          setTimeout(() => setWaFeedback(''), 2200)
                        })
                      }}
                    >
                      Salin Pesan WhatsApp
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'rekap' && (
                <div id="app-panel-rekap" className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-warm-ivory border border-hairline rounded p-3">
                      <span className="block font-mono text-[11px] text-warm-stone uppercase">
                        Hadir
                      </span>
                      <span className="block font-mono text-xl font-medium text-forest tabular-nums mt-0.5">
                        142
                      </span>
                      <span className="block text-[11px] text-warm-stone">
                        248 estimasi kursi
                      </span>
                    </div>
                    <div className="bg-warm-ivory border border-hairline rounded p-3">
                      <span className="block font-mono text-[11px] text-warm-stone uppercase">
                        Berhalangan
                      </span>
                      <span className="block font-mono text-xl font-medium text-deep-charcoal tabular-nums mt-0.5">
                        19
                      </span>
                      <span className="block text-[11px] text-warm-stone">
                        Kirim doa restu
                      </span>
                    </div>
                    <div className="bg-warm-ivory border border-hairline rounded p-3">
                      <span className="block font-mono text-[11px] text-warm-stone uppercase">
                        Ucapan
                      </span>
                      <span className="block font-mono text-xl font-medium text-terracotta tabular-nums mt-0.5">
                        96
                      </span>
                      <span className="block text-[11px] text-warm-stone">
                        Real-time sync
                      </span>
                    </div>
                  </div>

                  <div className="border border-hairline rounded overflow-hidden">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-soft-linen/80 border-b border-hairline font-mono text-[11px] uppercase text-warm-stone">
                        <tr>
                          <th className="px-3.5 py-2.5 font-medium">
                            Nama Tamu
                          </th>
                          <th className="px-3.5 py-2.5 font-medium">Status</th>
                          <th className="px-3.5 py-2.5 font-medium text-right">
                            Kursi
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-hairline bg-warm-ivory/60">
                        {[
                          ['Anisa Putri', 'Hadir', '2', true],
                          ['Dimas Pratama', 'Hadir', '1', true],
                          ['Rina Kusuma', 'Berhalangan', '0', false],
                          ['Budi Santoso & Partner', 'Hadir', '2', true],
                        ].map(([name, status, seats, ok]) => (
                          <tr key={String(name)}>
                            <td className="px-3.5 py-2.5 font-medium text-deep-charcoal">
                              {name}
                            </td>
                            <td className="px-3.5 py-2.5">
                              <span
                                className={`font-mono text-[11px] px-2 py-0.5 rounded-full ${
                                  ok
                                    ? 'text-forest bg-forest/10'
                                    : 'text-warm-stone bg-soft-linen'
                                }`}
                              >
                                {status}
                              </span>
                            </td>
                            <td className="px-3.5 py-2.5 text-right font-mono tabular-nums text-warm-stone">
                              {seats}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'album' && (
                <div id="app-panel-album" className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
                    <div>
                      <h3 className="text-sm font-semibold text-deep-charcoal">
                        QR Album Foto Tamu (Shared Storage)
                      </h3>
                      <p className="text-xs text-warm-stone mt-0.5">
                        Tamu cukup scan QR di meja acara, foto bareng, langsung
                        tersimpan di satu tautan bersama.
                      </p>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-forest bg-forest/10 px-2 py-0.5 rounded">
                      Tanpa Instal Aplikasi
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                    <div className="sm:col-span-5 bg-warm-ivory border border-hairline rounded p-4 flex flex-col items-center justify-between text-center gap-2.5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta">
                        KARTU MEJA ACARA
                      </span>
                      <div className="bg-white p-2.5 border border-hairline rounded-sm">
                        <QrMark />
                      </div>
                      <div>
                        <p
                          id="studio-qr-couple"
                          className="font-script text-2xl leading-none text-deep-charcoal"
                        >
                          {state.couple}
                        </p>
                        <span className="block font-mono text-[11px] text-warm-stone mt-1">
                          Scan → Foto Bareng → Unggah
                        </span>
                      </div>
                    </div>

                    <div className="sm:col-span-7 flex flex-col justify-between gap-3">
                      <div className="bg-warm-ivory border border-hairline rounded p-3.5 space-y-2">
                        <span className="block font-mono text-[11px] uppercase tracking-wider text-warm-stone">
                          Tautan Folder Foto Bersama
                        </span>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            id="studio-album-url-text"
                            className="font-mono text-xs text-terracotta truncate"
                          >
                            {`twoofus.id/${slug}/album`}
                          </span>
                          <button
                            id="studio-copy-album-btn"
                            type="button"
                            className="taste-btn shrink-0 min-h-[30px] px-2.5 text-[11px] font-medium bg-deep-charcoal text-warm-ivory rounded hover:bg-terracotta"
                            onClick={() => {
                              void safeCopyText(
                                `https://twoofus.id/${slug}/album`,
                              ).then((ok) => {
                                setCopyAlbumLabel(
                                  ok ? 'Tersalin' : 'Salin Manual',
                                )
                                setTimeout(
                                  () => setCopyAlbumLabel('Salin'),
                                  1800,
                                )
                              })
                            }}
                          >
                            {copyAlbumLabel}
                          </button>
                        </div>
                      </div>

                      <div className="bg-warm-ivory border border-hairline rounded p-3.5 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-deep-charcoal">
                            Penyimpanan Foto Acara
                          </span>
                          <span className="font-mono text-[11px] text-forest tabular-nums">
                            <span id="studio-album-count">6</span> Foto · 24.0
                            MB / 2 GB
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-soft-linen rounded-full overflow-hidden">
                          <div
                            className="h-full bg-forest rounded-full"
                            style={{ width: '14%' }}
                          />
                        </div>
                        <p className="text-[11px] text-warm-stone leading-snug">
                          Semua tamu yang memiliki tautan dapat melihat &amp;
                          mengunduh foto kebersamaan kapan saja.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <AlbumLink
                          couple={state.couple}
                          dateIso={state.dateIso}
                          location={state.location}
                          id="studio-open-album-btn"
                          className="taste-btn flex-1 min-h-[40px] px-3.5 text-xs font-medium bg-terracotta text-paper-low rounded hover:bg-terracotta-dark inline-flex items-center justify-center"
                        >
                          Buka Halaman Album →
                        </AlbumLink>
                        <button
                          id="studio-download-qr-btn"
                          type="button"
                          className="taste-btn min-h-[40px] px-3 text-xs font-medium bg-warm-ivory text-deep-charcoal border border-hairline-strong rounded hover:bg-soft-linen"
                          onClick={() =>
                            downloadQrCardSvg(state.couple, state.dateIso)
                          }
                        >
                          Unduh QR Cetak
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-5 mt-5 border-t border-hairline flex flex-wrap items-center justify-between gap-3 text-xs">
              <span
                id="studio-mode-hint"
                className="font-mono text-[11px] text-warm-stone"
              >
                {meta.hint}
              </span>
              {landing ? (
                <Link
                  id="studio-next-step-btn"
                  to="/studio"
                  className="taste-btn inline-flex items-center justify-center min-h-[40px] px-3.5 text-xs font-medium bg-warm-ivory text-deep-charcoal border border-hairline-strong rounded hover:bg-soft-linen"
                >
                  Coba mode lainnya →
                </Link>
              ) : (
                <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
                  {prevTab && (
                    <button
                      id="studio-prev-step-btn"
                      type="button"
                      onClick={() => onTabChange?.(prevTab)}
                      className="taste-btn inline-flex items-center justify-center min-h-[44px] px-3.5 text-xs font-medium bg-warm-ivory text-deep-charcoal border border-hairline-strong rounded hover:bg-soft-linen"
                    >
                      ← {TAB_LABEL[prevTab]}
                    </button>
                  )}
                  {meta.nextTab && (
                    <button
                      id="studio-next-step-btn"
                      type="button"
                      onClick={() =>
                        meta.nextTab && onTabChange?.(meta.nextTab)
                      }
                      className="taste-btn flex-1 sm:flex-none inline-flex items-center justify-center min-h-[44px] px-4 text-xs font-medium bg-terracotta text-paper-low rounded hover:bg-terracotta-dark"
                    >
                      {meta.nextLabel}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          <div
            id="studio-phone-pane"
            className={`${
              phoneOpen ? 'flex' : 'hidden'
            } lg:flex lg:col-span-5 bg-soft-linen/50 p-5 sm:p-8 lg:min-h-[450px] flex-col items-center justify-center border-t lg:border-t-0 border-hairline`}
          >
            <div className="w-full max-w-[290px] rounded-[28px] border-2 border-hairline-strong bg-paper-low p-2.5 shadow-[0_18px_36px_-18px_rgba(28,26,23,0.16)]">
              <div className="flex items-center justify-between px-3 py-1.5 mb-2 bg-soft-linen rounded-t-[18px] border-b border-hairline">
                <span
                  id="phone-chrome-url"
                  className="font-mono text-[10px] text-deep-charcoal truncate"
                >
                  {`twoofus.id/${slug}`}
                </span>
                <div className="flex items-center gap-1">
                  {(
                    [
                      ['sampul', 'Sampul'],
                      ['rsvp', 'Isi'],
                    ] as const
                  ).map(([key, label]) => {
                    const on = phoneTab === key
                    return (
                      <button
                        key={key}
                        type="button"
                        data-phone-tab={key}
                        className={`phone-tab px-1.5 py-0.5 text-[9px] font-mono rounded ${
                          on
                            ? 'bg-deep-charcoal text-warm-ivory'
                            : 'text-warm-stone'
                        }`}
                        onClick={() => setPhoneTab(key)}
                      >
                        {label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div
                id="phone-screen"
                className="rounded-b-[18px] border border-hairline min-h-[385px] p-5 flex flex-col justify-between text-center transition-colors duration-300"
                style={{
                  backgroundColor: themeObj.bg,
                  color: themeObj.ink,
                  borderColor: themeObj.border,
                }}
              >
                {phoneTab === 'sampul' ? (
                  <div
                    id="phone-view-sampul"
                    className="anim-fade flex-1 flex flex-col justify-between border border-current/15 rounded-sm p-4"
                  >
                    <div>
                      <p
                        id="phone-eyebrow"
                        className="font-mono text-[9px] uppercase tracking-[0.2em]"
                        style={{ color: themeObj.accentSoft }}
                      >
                        THE WEDDING OF
                      </p>
                    </div>
                    <div className="my-3">
                      <p
                        id="phone-couple"
                        className="font-script text-[2.3rem] leading-tight"
                      >
                        {state.couple}
                      </p>
                      <div className="w-8 h-px bg-current opacity-20 mx-auto my-2.5" />
                      <p id="phone-date" className="font-mono text-[10px]">
                        {formattedDate}
                      </p>
                      <p
                        id="phone-location"
                        className="text-[11px] opacity-75 mt-1"
                      >
                        {state.location}
                      </p>
                    </div>
                    <div className="space-y-2.5">
                      <div className="border border-current/15 rounded-sm py-2 px-2">
                        <span className="block text-[9px] opacity-70">
                          Kepada Yth.
                        </span>
                        <span
                          id="phone-guest"
                          className="block text-xs font-medium truncate"
                        >
                          {state.guest}
                        </span>
                      </div>
                      <DemoLink
                        couple={state.couple}
                        theme={state.theme}
                        guest={state.guest}
                        dateIso={state.dateIso}
                        location={state.location}
                        id="phone-open-demo-btn"
                        className="taste-btn w-full py-2 px-3 text-[11px] font-medium rounded-sm bg-deep-charcoal text-warm-ivory inline-flex items-center justify-center"
                      >
                        Buka Demo Penuh →
                      </DemoLink>
                    </div>
                  </div>
                ) : (
                  <div
                    id="phone-view-rsvp"
                    className="anim-fade flex-1 flex flex-col justify-between border border-current/15 rounded-sm p-4 text-left"
                  >
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-widest opacity-65 mb-2">
                        RANGKAIAN &amp; RSVP
                      </p>
                      <p
                        id="phone-rsvp-couple"
                        className="font-serif text-xl font-medium"
                      >
                        {state.couple}
                      </p>
                      <p
                        id="phone-rsvp-date"
                        className="font-mono text-[10px] opacity-75 mb-3"
                      >
                        {formattedDate}
                      </p>
                      <div className="border border-current/15 rounded-sm p-2.5 text-[11px] space-y-1 mb-3">
                        <p className="font-medium">Akad &amp; Resepsi</p>
                        <p className="font-mono text-[10px] opacity-80">
                          08.00 – 14.00 WIB
                        </p>
                        <p id="phone-rsvp-loc" className="opacity-75">
                          {state.location}
                        </p>
                      </div>
                      <div className="border border-current/15 rounded-sm p-2.5 text-[11px]">
                        <p className="font-medium">QR Album Foto Tamu</p>
                        <p className="opacity-75 text-[10px] mt-0.5">
                          Tersedia di dalam halaman undangan.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      id="phone-back-sampul"
                      className="w-full py-2 text-[11px] font-mono border border-current/25 rounded-sm text-center"
                      onClick={() => setPhoneTab('sampul')}
                    >
                      Kembali ke Sampul
                    </button>
                  </div>
                )}
              </div>
              <button
                type="button"
                className="lg:hidden mt-4 min-h-[44px] px-3.5 text-[11px] font-medium rounded border border-hairline-strong bg-warm-ivory text-deep-charcoal"
                onClick={() => setPhoneOpen(false)}
              >
                Tutup Pratinjau
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
