import { useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { exportCsv } from '#/lib/studio-dashboard'
import type { DashboardState } from '#/lib/studio-dashboard'

type Props = {
  state: DashboardState
  setState: Dispatch<SetStateAction<DashboardState>>
  toast: (msg: string) => void
}

type RsvpFilter = 'all' | 'hadir' | 'tidak' | 'ragu'

const FILTERS: Array<{ id: RsvpFilter; label: string }> = [
  { id: 'all', label: 'Semua' },
  { id: 'hadir', label: 'Hadir' },
  { id: 'tidak', label: 'Berhalangan' },
  { id: 'ragu', label: 'Ragu' },
]

export function RsvpTab({ state, setState, toast }: Props) {
  const [filter, setFilter] = useState<RsvpFilter>('all')
  const [search, setSearch] = useState('')

  const hadir = state.rsvps.filter((r) => r.status === 'hadir')
  const nonHadir = state.rsvps.filter((r) => r.status !== 'hadir')
  const kursi = hadir.reduce((s, r) => s + (Number(r.pax) || 0), 0)

  const q = search.toLowerCase().trim()
  const list = state.rsvps.filter(
    (r) =>
      (filter === 'all' || r.status === filter) &&
      (!q ||
        r.name.toLowerCase().includes(q) ||
        r.wish.toLowerCase().includes(q)),
  )

  return (
    <section
      id="tab-rsvp"
      className="tab-panel is-active divide-y divide-hairline"
    >
      <div className="px-5 sm:px-8 py-6 bg-paper-low/50 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-terracotta">
            BAB 03 / KONFIRMASI &amp; UCAPAN
          </p>
          <h1 className="font-serif text-3xl sm:text-[36px] leading-tight text-deep-charcoal mt-0.5">
            Rekap RSVP
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            exportCsv(state)
            toast('CSV RSVP diunduh ✓')
          }}
          className="min-h-[40px] lg:min-h-0 px-3.5 py-2 border border-hairline-strong bg-paper-low hover:border-deep-charcoal hover:bg-soft-linen font-mono text-[10px] uppercase tracking-wider flex items-center gap-1.5 transition-colors"
        >
          <span className="ms text-[15px]">download</span>
          <span>Ekspor CSV</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-hairline bg-paper-low">
        <div className="p-5">
          <p className="font-mono text-[9px] uppercase tracking-wider text-warm-stone">
            Total Respons
          </p>
          <p className="font-serif text-4xl text-deep-charcoal tabular-nums mt-1">
            {state.rsvps.length}
          </p>
        </div>
        <div className="p-5">
          <p className="font-mono text-[9px] uppercase tracking-wider text-forest">
            Hadir
          </p>
          <p className="font-serif text-4xl text-forest tabular-nums mt-1">
            {hadir.length}
          </p>
        </div>
        <div className="p-5">
          <p className="font-mono text-[9px] uppercase tracking-wider text-deep-charcoal">
            Estimasi Kursi
          </p>
          <p className="font-serif text-4xl text-deep-charcoal tabular-nums mt-1">
            {kursi}
          </p>
        </div>
        <div className="p-5">
          <p className="font-mono text-[9px] uppercase tracking-wider text-warm-stone">
            Berhalangan / Ragu
          </p>
          <p className="font-serif text-4xl text-warm-stone tabular-nums mt-1">
            {nonHadir.length}
          </p>
        </div>
      </div>

      <div className="px-5 sm:px-8 py-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-2.5">
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            {FILTERS.map((f) => {
              const active = filter === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`min-h-[40px] lg:min-h-0 px-1 pb-1 border-b-2 text-[11px] transition-colors inline-flex items-center ${
                    active
                      ? 'border-terracotta font-medium text-deep-charcoal'
                      : 'border-transparent text-warm-stone hover:text-deep-charcoal'
                  }`}
                >
                  {f.label}
                </button>
              )
            })}
          </div>
          <input
            type="search"
            placeholder="Cari ucapan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="ed-input sm:w-48"
          />
        </div>
        <div className="divide-y divide-hairline">
          {list.length === 0 ? (
            <p className="py-6 text-center text-[12px] text-warm-stone">
              Tidak ada data RSVP.
            </p>
          ) : (
            list.map((r) => (
              <div
                key={r.id}
                className="py-3.5 px-2 -mx-2 flex items-start justify-between gap-3 hover:bg-paper-low transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-[12px] text-deep-charcoal">
                      {r.name}
                    </span>
                    <span
                      className={`font-mono text-[10px] uppercase ${
                        r.status === 'hadir'
                          ? 'text-forest'
                          : r.status === 'ragu'
                            ? 'text-terracotta'
                            : 'text-warm-stone'
                      }`}
                    >
                      {r.status}
                    </span>
                    {r.pax > 0 ? (
                      <span className="font-mono text-[10px] text-warm-stone tabular-nums">
                        {r.pax} kursi
                      </span>
                    ) : null}
                  </div>
                  <p className="text-[12px] text-warm-stone mt-0.5">{r.wish}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Hapus ucapan ${r.name}`}
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      rsvps: prev.rsvps.filter((x) => x.id !== r.id),
                    }))
                  }
                  className="min-w-[40px] min-h-[40px] lg:min-w-0 lg:min-h-0 px-2 py-1 text-terracotta hover:bg-terracotta hover:text-paper-low font-mono text-[11px] transition-colors inline-flex items-center justify-center shrink-0"
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  )
}
