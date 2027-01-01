import type { FormEvent } from 'react'
import {
  albumQrDataUrl,
  buildWaMsg,
  formatDateID,
  getAlbumShortlink,
  getFirstActiveDateText,
  themeVarsStyle,
} from '#/lib/studio-dashboard'
import type { DashboardState, ThemeDef } from '#/lib/studio-dashboard'

export type RsvpSubmitPayload = {
  name: string
  status: 'hadir' | 'ragu' | 'tidak'
  pax: number
  wish: string
}

type Props = {
  state: DashboardState
  theme: ThemeDef
  prefix: string
  guestOnly?: boolean
  onRsvpSubmit?: (payload: RsvpSubmitPayload) => void
  onCopyAccount?: (num: string) => void
  onDownloadIcs?: () => void
  onOpenQris?: () => void
  onDownloadQris?: () => void
}

function StackedCoupleTitle({
  couple,
  accent,
}: {
  couple: string
  accent: string
}) {
  const raw = String(couple || 'Nadia & Raka').trim() || 'Nadia & Raka'
  const parts = raw
    .split(/\s*(?:&|\bdan\b|\band\b)\s*/i)
    .map((s) => s.trim())
    .filter(Boolean)
  if (parts.length >= 2) {
    return (
      <span className="flex flex-col items-center text-center leading-none">
        <span className="block leading-[1.08]">{parts[0]}</span>
        <span
          className="block my-1 text-[0.58em] leading-none italic opacity-85"
          style={{ color: accent }}
        >
          &amp;
        </span>
        <span className="block leading-[1.08]">
          {parts.slice(1).join(' & ')}
        </span>
      </span>
    )
  }
  return (
    <span className="flex flex-col items-center text-center leading-none">
      <span className="block leading-[1.08]">{raw}</span>
    </span>
  )
}

export function InvitationPreview({
  state,
  theme,
  prefix,
  guestOnly = false,
  onRsvpSubmit,
  onCopyAccount,
  onDownloadIcs,
  onOpenQris,
  onDownloadQris,
}: Props) {
  const p = prefix || 'pv'
  const t = theme
  const titleCls = t.scriptTitle
    ? 'font-script text-[42px] leading-[0.95]'
    : 'font-serif uppercase tracking-[0.14em] text-[28px] leading-tight'

  const activeSchedules = state.schedules.filter((s) => s.visible !== false)
  const shortlink = getAlbumShortlink(state.slug)

  const handleRsvp = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const name = String(fd.get('name') || '').trim()
    const statusRaw = String(fd.get('status') || 'hadir')
    const status: RsvpSubmitPayload['status'] =
      statusRaw === 'tidak' ? 'tidak' : statusRaw === 'ragu' ? 'ragu' : 'hadir'
    const pax = status === 'tidak' ? 0 : Math.max(0, Number(fd.get('pax') || 1))
    const wish = String(fd.get('wish') || '').trim()
    if (!name || !wish) return
    onRsvpSubmit?.({ name, status, pax, wish })
    e.currentTarget.reset()
  }

  return (
    <div className="inv-scope min-h-full" style={themeVarsStyle(t)}>
      {/* SAMPUL */}
      <section
        id={`${p}-sampul`}
        data-pv-sec="pv-sampul"
        className="px-5 pt-7 pb-8 text-center border-b inv-border"
      >
        <div className="relative mx-auto max-w-[260px] border inv-border rounded-t-full pt-7 pb-5 px-4 inv-surface">
          <p className="font-mono text-[8px] tracking-[0.26em] uppercase inv-muted mb-2">
            THE WEDDING OF
          </p>
          <h2 className={`${titleCls} mb-2`}>
            <StackedCoupleTitle couple={state.couple} accent={t.accent} />
          </h2>
          <p className="font-mono text-[9px] inv-accent tracking-wider mb-4">
            {getFirstActiveDateText(state)}
          </p>
          <div className="mx-auto w-[148px] aspect-[4/5] rounded-t-full overflow-hidden border inv-border inv-surface-alt flex items-center justify-center">
            <img
              src={state.coverUrl || ''}
              alt={state.couple}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          </div>
          <div className="border-t inv-border pt-3 mt-4">
            <p className="font-mono text-[8px] uppercase tracking-[0.18em] inv-muted">
              Kepada Yth.
            </p>
            <p className="font-serif text-[16px] font-medium mt-0.5">
              {state.sampleGuest || 'Tamu Undangan'}
            </p>
          </div>
          {state.music ? (
            <p className="font-mono text-[7px] inv-muted mt-3 truncate">
              ♪ {state.music}
            </p>
          ) : null}
        </div>
      </section>

      {/* MEMPELAI */}
      <section
        id={`${p}-mempelai`}
        data-pv-sec="pv-mempelai"
        className="px-5 py-8 text-center border-b inv-border inv-surface-alt space-y-5"
      >
        <p className="font-serif italic text-[13px] leading-relaxed">
          {state.quote}
        </p>
        <div className="pt-2 space-y-1">
          <h3 className="font-serif text-[21px] font-medium">
            {state.brideFull}
          </h3>
          <p className="text-[10px] inv-muted">{state.brideParents}</p>
        </div>
        <div className="font-script text-3xl inv-accent leading-none">
          &amp;
        </div>
        <div className="space-y-1">
          <h3 className="font-serif text-[21px] font-medium">
            {state.groomFull}
          </h3>
          <p className="text-[10px] inv-muted">{state.groomParents}</p>
        </div>
      </section>

      {/* JADWAL */}
      <section
        id={`${p}-jadwal`}
        data-pv-sec="pv-jadwal"
        className="px-5 py-8 border-b inv-border text-center space-y-4"
      >
        <p className="font-mono text-[9px] tracking-[0.22em] uppercase inv-muted">
          Rangkaian Acara
        </p>
        <div className="space-y-3">
          {activeSchedules.length > 0 ? (
            activeSchedules.map((s) => (
              <div
                key={s.id}
                className="border inv-border inv-surface p-4 space-y-1.5"
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] inv-accent">
                  {s.title || 'Acara'}
                </p>
                <p className="font-serif text-[16px] font-medium">
                  {formatDateID(s.date)}
                </p>
                <p className="font-mono text-[10px] inv-muted">
                  {s.untilDone
                    ? `${s.startTime} – Selesai ${s.tz}`
                    : `${s.startTime} – ${s.endTime} ${s.tz}`}
                </p>
                {s.venue ? (
                  <p className="text-[11px] font-medium pt-1">{s.venue}</p>
                ) : null}
                {s.address ? (
                  <p className="text-[10px] inv-muted">{s.address}</p>
                ) : null}
                {s.note ? (
                  <p className="text-[9px] italic inv-muted pt-0.5">{s.note}</p>
                ) : null}
                {s.maps ? (
                  <a
                    href={s.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center min-h-[40px] lg:min-h-0 mt-2 px-3 py-1 border inv-border font-mono text-[8px] uppercase tracking-wider hover:opacity-75 transition-opacity"
                  >
                    Google Maps
                  </a>
                ) : null}
              </div>
            ))
          ) : (
            <p className="text-[10px] inv-muted">Belum ada jadwal aktif.</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => onDownloadIcs?.()}
          className="w-full min-h-[40px] lg:min-h-0 py-2 inv-accent-bg font-mono text-[9px] uppercase tracking-[0.14em] hover:opacity-90 transition-opacity"
        >
          Simpan Semua ke Kalender (.ics)
        </button>
      </section>

      {/* CERITA SINGKAT */}
      {state.storiesEnabled !== false && state.stories.length > 0 ? (
        <section
          id={`${p}-cerita`}
          data-pv-sec="pv-cerita"
          className="px-5 py-8 border-b inv-border inv-surface-alt space-y-4"
        >
          <div className="text-center">
            <p className="font-mono text-[9px] tracking-[0.22em] uppercase inv-muted">
              Perjalanan
            </p>
            <h3 className="font-serif text-[22px] italic">Cerita Singkat</h3>
          </div>
          <div className="space-y-4 border-l inv-border pl-4 ml-1 text-left">
            {state.stories.map((st, idx) => (
              <div key={st.id} className="relative space-y-1">
                <span className="absolute -left-[20.5px] top-1.5 w-2 h-2 rounded-full inv-accent-bg" />
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="font-serif text-[16px] font-medium">
                    {st.title || `Momen ${idx + 1}`}
                  </h4>
                  {st.period ? (
                    <span className="font-mono text-[9px] inv-accent shrink-0">
                      {st.period}
                    </span>
                  ) : null}
                </div>
                {st.body ? (
                  <p className="text-[10px] inv-muted leading-relaxed whitespace-pre-line">
                    {st.body}
                  </p>
                ) : null}
                {st.photo ? (
                  <img
                    src={st.photo}
                    alt={st.title}
                    className="w-full max-h-[160px] object-cover border inv-border mt-1.5"
                  />
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : !guestOnly ? (
        <section
          id={`${p}-cerita`}
          data-pv-sec="pv-cerita"
          className="px-5 py-6 border-b inv-border text-center"
        >
          <p className="font-mono text-[8px] uppercase tracking-wider inv-muted">
            Section Cerita Singkat disembunyikan / kosong
          </p>
        </section>
      ) : null}

      {/* GALERI */}
      <section
        id={`${p}-galeri`}
        data-pv-sec="pv-galeri"
        className="px-5 py-8 border-b inv-border"
      >
        <p className="font-mono text-[9px] tracking-[0.22em] uppercase inv-muted text-center mb-4">
          Galeri Pre-Wedding
        </p>
        <div className="grid grid-cols-2 gap-2">
          {state.gallery.map((g) => (
            <figure key={g.id} className="space-y-1">
              <div className="aspect-[4/5] border inv-border overflow-hidden inv-surface">
                <img
                  src={g.url}
                  alt={g.caption || ''}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.visibility = 'hidden'
                  }}
                />
              </div>
              {g.caption ? (
                <figcaption className="text-[8px] inv-muted text-center truncate">
                  {g.caption}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      </section>

      {/* RSVP */}
      <section
        id={`${p}-rsvp`}
        data-pv-sec="pv-rsvp"
        className="px-5 py-8 border-b inv-border inv-surface-alt space-y-4"
      >
        <div className="text-center">
          <p className="font-mono text-[9px] tracking-[0.22em] uppercase inv-muted">
            Konfirmasi
          </p>
          <h3 className="font-serif text-[22px] italic">RSVP &amp; Ucapan</h3>
        </div>
        <form
          onSubmit={handleRsvp}
          key={`${p}-rsvp-form`}
          className="border inv-border inv-surface p-3.5 space-y-2.5 text-left"
        >
          <input
            name="name"
            type="text"
            required
            defaultValue={state.sampleGuest}
            placeholder="Nama Anda"
            className="inv-input w-full bg-transparent border-0 border-b inv-border py-1 text-[11px] focus:outline-none focus:ring-0"
          />
          <div className="grid grid-cols-2 gap-2">
            <select
              name="status"
              className="inv-input w-full bg-transparent border-0 border-b inv-border py-1 text-[10px] focus:outline-none focus:ring-0"
            >
              <option value="hadir" className="bg-paper-low text-deep-charcoal">
                Hadir
              </option>
              <option value="ragu" className="bg-paper-low text-deep-charcoal">
                Masih Ragu
              </option>
              <option value="tidak" className="bg-paper-low text-deep-charcoal">
                Berhalangan
              </option>
            </select>
            <input
              name="pax"
              type="number"
              min="0"
              max="6"
              defaultValue={2}
              className="inv-input w-full bg-transparent border-0 border-b inv-border py-1 text-[11px] font-mono tabular-nums focus:outline-none focus:ring-0"
            />
          </div>
          <textarea
            name="wish"
            rows={2}
            required
            placeholder="Doa & ucapan..."
            className="inv-input w-full bg-transparent border inv-border p-1.5 text-[10px] focus:outline-none focus:ring-0"
          />
          <button
            type="submit"
            className="w-full min-h-[40px] lg:min-h-0 py-2 inv-accent-bg font-mono text-[9px] uppercase tracking-wider hover:opacity-90 transition-opacity"
          >
            Kirim Konfirmasi
          </button>
        </form>
        <div
          data-lenis-prevent
          className="space-y-2 max-h-[160px] overflow-y-auto thin-scroll"
        >
          {state.rsvps.map((r) => (
            <div key={r.id} className="border-l-2 inv-border pl-2.5">
              <div className="flex justify-between text-[10px]">
                <strong>{r.name}</strong>
                <span className="font-mono text-[8px] uppercase inv-muted">
                  {r.status}
                </span>
              </div>
              <p className="text-[9px] inv-muted">{r.wish}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AMPLOP DIGITAL & QRIS */}
      <section
        id={`${p}-amplop`}
        data-pv-sec="pv-amplop"
        className="px-5 py-8 border-b inv-border space-y-3"
      >
        <div className="text-center">
          <p className="font-mono text-[9px] tracking-[0.22em] uppercase inv-muted">
            Tanda Kasih
          </p>
          <h3 className="font-serif text-[22px] italic">Amplop Digital</h3>
        </div>
        {state.banks.map((b) => (
          <div
            key={b.id}
            className="border inv-border inv-surface p-3 flex items-center justify-between gap-2 text-left"
          >
            <div className="min-w-0">
              <p className="font-mono text-[9px] uppercase tracking-wider inv-accent">
                {b.name}
              </p>
              <p className="font-mono text-[12px] font-medium tabular-nums mt-0.5">
                {b.num}
              </p>
              <p className="text-[9px] inv-muted">{b.holder}</p>
            </div>
            <button
              type="button"
              onClick={() => onCopyAccount?.((b.num || '').replace(/\s+/g, ''))}
              className="min-h-[40px] lg:min-h-0 px-2.5 py-1 border inv-border font-mono text-[8px] uppercase tracking-wider shrink-0 hover:opacity-75 transition-opacity"
            >
              Salin
            </button>
          </div>
        ))}
        {state.qris.enabled ? (
          state.qris.dataUrl ? (
            <div className="border inv-border inv-surface p-4 text-center space-y-2.5">
              <p className="font-mono text-[8px] uppercase tracking-[0.2em] inv-accent">
                QRIS Pembayaran
              </p>
              <div className="mx-auto max-w-[200px] bg-white p-3 border border-[#E5E0D5]">
                <img
                  src={state.qris.dataUrl}
                  alt="QRIS Pembayaran"
                  className="w-full aspect-square object-contain block"
                />
              </div>
              {state.qris.label ? (
                <p className="text-[11px] font-medium">{state.qris.label}</p>
              ) : null}
              {state.qris.note ? (
                <p className="text-[9px] inv-muted leading-snug">
                  {state.qris.note}
                </p>
              ) : null}
              <p className="text-[8px] inv-muted leading-snug border-t inv-border pt-2">
                Simpan gambar lalu scan dari galeri di aplikasi m-Banking /
                e-Wallet.
              </p>
              <div className="flex gap-2 justify-center pt-0.5">
                <button
                  type="button"
                  onClick={() => onOpenQris?.()}
                  className="min-h-[40px] lg:min-h-0 px-2.5 py-1.5 border inv-border font-mono text-[8px] uppercase tracking-wider inv-surface-alt hover:opacity-80 transition-opacity"
                >
                  Perbesar QRIS
                </button>
                <button
                  type="button"
                  onClick={() => onDownloadQris?.()}
                  className="min-h-[40px] lg:min-h-0 px-2.5 py-1.5 inv-accent-bg font-mono text-[8px] uppercase tracking-wider hover:opacity-90 transition-opacity"
                >
                  Simpan QRIS
                </button>
              </div>
            </div>
          ) : !guestOnly ? (
            <div className="border border-dashed inv-border p-3 text-center">
              <p className="font-mono text-[8px] uppercase tracking-wider inv-muted">
                QRIS belum diunggah
              </p>
              <p className="text-[9px] inv-muted mt-0.5">
                Tersembunyi dari tamu sampai file diunggah.
              </p>
            </div>
          ) : null
        ) : null}
      </section>

      {/* ALBUM QR */}
      <section
        id={`${p}-album`}
        data-pv-sec="pv-album"
        className="px-5 py-8 inv-surface-alt text-center space-y-3"
      >
        <p className="font-mono text-[9px] tracking-[0.22em] uppercase inv-accent">
          Album Bersama
        </p>
        <h3 className="font-serif text-[20px] italic">Unggah Foto Momen</h3>
        <div className="mx-auto w-[84px] h-[84px] bg-white p-1.5 border inv-border flex items-center justify-center">
          <img
            src={albumQrDataUrl(`https://${shortlink}`, 70, '#1C1A17')}
            alt="QR Album Foto"
            className="w-full h-full block"
          />
        </div>
        <p className="font-mono text-[9px]">{shortlink}</p>
        <p className="text-[9px] inv-muted pt-2 font-mono tracking-widest">
          twoofus.id
        </p>
      </section>
    </div>
  )
}

type OgProps = {
  state: DashboardState
}

export function OgCardPreview({ state }: OgProps) {
  return (
    <div
      data-lenis-prevent
      className="bg-[#EFEAE2] rounded-b-[20px] p-3 h-full overflow-y-auto thin-scroll"
    >
      <div className="bg-[#DCF8C6] rounded-md rounded-tr-none p-2 border border-black/5 shadow-sm space-y-2">
        <div className="bg-white rounded overflow-hidden border border-black/10">
          <div className="aspect-[16/9] bg-soft-linen overflow-hidden flex items-center justify-center">
            <img
              src={state.coverUrl || ''}
              alt="Sampul"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          </div>
          <div className="p-2">
            <p className="font-mono text-[8px] uppercase text-warm-stone">
              twoofus.id
            </p>
            <p className="text-[11px] font-semibold text-deep-charcoal leading-snug">
              Undangan Pernikahan {state.couple}
            </p>
            <p className="text-[9px] text-warm-stone mt-0.5 line-clamp-2">
              Kepada Yth. {state.sampleGuest} — {getFirstActiveDateText(state)}
            </p>
          </div>
        </div>
        <p className="text-[10px] leading-relaxed text-deep-charcoal whitespace-pre-wrap break-words">
          {buildWaMsg(state, state.sampleGuest)}
        </p>
        <p className="text-[9px] text-right text-deep-charcoal/80 font-mono">
          09:41 ✓✓
        </p>
      </div>
    </div>
  )
}
