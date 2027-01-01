import { useState } from 'react'
import type { Dispatch, FormEvent, SetStateAction } from 'react'
import { safeCopyText } from '#/lib/helpers'
import { buildWaMsg, uid } from '#/lib/studio-dashboard'
import type { DashboardState } from '#/lib/studio-dashboard'

type Props = {
  state: DashboardState
  setState: Dispatch<SetStateAction<DashboardState>>
  toast: (msg: string) => void
}

const TOKENS = ['{tamu}', '{pasangan}', '{tanggal}', '{link}']

export function WhatsappTab({ state, setState, toast }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [bulkOpen, setBulkOpen] = useState(false)
  const [bulkText, setBulkText] = useState('')
  const [search, setSearch] = useState('')

  const patch = (partial: Partial<DashboardState>) =>
    setState((prev) => ({ ...prev, ...partial }))

  const submitGuest = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const n = name.trim()
    const p = phone.trim()
    if (!n) return
    setState((prev) => ({
      ...prev,
      guests: [
        { id: uid('gst'), name: n, phone: p, sent: false },
        ...prev.guests,
      ],
    }))
    setName('')
    setPhone('')
  }

  const importBulk = () => {
    const lines = bulkText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
    if (lines.length === 0) return
    setState((prev) => {
      const added = lines.map((l) => {
        const p = l.split('|').map((x) => x.trim())
        return { id: uid('gst'), name: p[0], phone: p[1] || '', sent: false }
      })
      return { ...prev, guests: [...added.reverse(), ...prev.guests] }
    })
    setBulkText('')
    setBulkOpen(false)
    toast(`${lines.length} tamu diimpor ✓`)
  }

  const q = search.toLowerCase().trim()
  const rows = state.guests.filter(
    (g) => !q || g.name.toLowerCase().includes(q),
  )

  const pickGuest = (guestName: string) => {
    patch({ sampleGuest: guestName })
    toast(`Sapaan aktif: ${guestName}`)
  }

  return (
    <section
      id="tab-whatsapp"
      className="tab-panel is-active divide-y divide-hairline"
    >
      <div className="px-5 sm:px-8 py-6 bg-paper-low/50">
        <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-terracotta">
          BAB 02 / DISTRIBUSI PERSONAL
        </p>
        <h1 className="font-serif text-3xl sm:text-[36px] leading-tight text-deep-charcoal mt-0.5">
          Sebar WhatsApp
        </h1>
      </div>

      <div className="px-5 sm:px-8 py-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-mono text-[10px] tracking-[0.16em] uppercase text-warm-stone">
            Template Pesan Pengantar
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {TOKENS.map((tok) => (
              <button
                key={tok}
                type="button"
                onClick={() => patch({ waTemplate: state.waTemplate + tok })}
                className="min-h-[40px] lg:min-h-0 px-2.5 lg:px-2 py-1 lg:py-0.5 border border-hairline-strong bg-paper-low hover:border-terracotta hover:text-terracotta font-mono text-[10px] transition-colors inline-flex items-center"
              >
                {tok}
              </button>
            ))}
          </div>
        </div>
        <textarea
          rows={6}
          value={state.waTemplate}
          onChange={(e) => patch({ waTemplate: e.target.value })}
          className="ed-textarea leading-relaxed"
        />
      </div>

      <div className="px-5 sm:px-8 py-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-mono text-[10px] tracking-[0.16em] uppercase text-warm-stone">
            Tambah Daftar Tamu
          </h2>
          <button
            type="button"
            onClick={() => setBulkOpen((v) => !v)}
            className="min-h-[40px] lg:min-h-0 font-mono text-[10px] uppercase tracking-wider text-terracotta hover:text-terracotta-dark underline underline-offset-2 transition-colors inline-flex items-center"
          >
            Tempel Massal
          </button>
        </div>
        <form
          onSubmit={submitGuest}
          className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
        >
          <div className="sm:col-span-5">
            <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone mb-1">
              Nama Tamu
            </label>
            <input
              type="text"
              required
              placeholder="Ibu Rina & Keluarga"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="ed-input"
            />
          </div>
          <div className="sm:col-span-4">
            <label className="block font-mono text-[9px] uppercase tracking-wider text-warm-stone mb-1">
              No. WhatsApp (opsional)
            </label>
            <input
              type="tel"
              placeholder="628123456789"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="ed-input font-mono text-[11px] tabular-nums"
            />
          </div>
          <div className="sm:col-span-3">
            <button
              type="submit"
              className="w-full min-h-[40px] lg:min-h-0 py-2 bg-deep-charcoal hover:bg-terracotta text-paper-low text-[11px] font-medium transition-colors"
            >
              + Tambah Tamu
            </button>
          </div>
        </form>

        {bulkOpen ? (
          <div className="border border-hairline bg-paper-low p-4 space-y-2.5">
            <p className="text-[11px] text-warm-stone">
              Satu tamu per baris. Format:{' '}
              <code className="font-mono text-[10px] bg-soft-linen px-1">
                Nama
              </code>{' '}
              atau{' '}
              <code className="font-mono text-[10px] bg-soft-linen px-1">
                Nama | 62812xxx
              </code>
            </p>
            <textarea
              rows={4}
              value={bulkText}
              onChange={(e) => setBulkText(e.target.value)}
              className="ed-textarea font-mono text-[11px]"
              placeholder={'Budi Santoso | 6281299001122\nKeluarga Pak Hendra'}
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setBulkOpen(false)}
                className="min-h-[40px] lg:min-h-0 px-3 py-1.5 border border-transparent hover:border-hairline font-mono text-[10px] text-warm-stone hover:text-deep-charcoal transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={importBulk}
                className="min-h-[40px] lg:min-h-0 px-3.5 py-1.5 bg-deep-charcoal hover:bg-terracotta text-paper-low font-mono text-[10px] uppercase tracking-wider transition-colors"
              >
                Impor Semua
              </button>
            </div>
          </div>
        ) : null}
      </div>

      <div className="px-5 sm:px-8 py-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-wider text-warm-stone">
            Klik nama tamu untuk uji sapaan di HP →
          </span>
          <input
            type="search"
            placeholder="Cari tamu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="ed-input sm:w-52"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-hairline font-mono text-[9px] uppercase tracking-[0.14em] text-warm-stone">
                <th className="py-2 pr-3 font-normal">Nama Tamu</th>
                <th className="py-2 px-2 font-normal whitespace-nowrap">
                  Status
                </th>
                <th className="py-2 pl-2 font-normal text-right whitespace-nowrap">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline text-[12px]">
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={3}
                    className="py-6 text-center text-[12px] text-warm-stone"
                  >
                    Belum ada tamu.
                  </td>
                </tr>
              ) : (
                rows.map((g) => (
                  <tr
                    key={g.id}
                    className="hover:bg-paper-low transition-colors"
                  >
                    <td className="py-2.5 pr-3">
                      <button
                        type="button"
                        onClick={() => pickGuest(g.name)}
                        className="min-h-[40px] lg:min-h-0 font-medium text-deep-charcoal hover:text-terracotta text-left transition-colors inline-flex flex-col justify-center"
                      >
                        <span>{g.name}</span>
                        {g.phone ? (
                          <span className="font-mono text-[10px] text-warm-stone tabular-nums">
                            {g.phone}
                          </span>
                        ) : null}
                      </button>
                    </td>
                    <td className="py-2.5 px-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() =>
                          patch({
                            guests: state.guests.map((x) =>
                              x.id === g.id ? { ...x, sent: !x.sent } : x,
                            ),
                          })
                        }
                        className={`min-h-[40px] lg:min-h-0 font-mono text-[10px] uppercase hover:underline transition-colors inline-flex items-center ${
                          g.sent ? 'text-forest' : 'text-warm-stone'
                        }`}
                      >
                        {g.sent ? '● Terkirim' : '○ Siap Kirim'}
                      </button>
                    </td>
                    <td className="py-2.5 pl-2 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            void safeCopyText(buildWaMsg(state, g.name)).then(
                              (ok) =>
                                toast(
                                  ok
                                    ? `Pesan ${g.name} disalin ✓`
                                    : 'Gagal menyalin',
                                ),
                            )
                          }}
                          className="min-h-[40px] lg:min-h-0 px-2.5 py-1 border border-hairline font-mono text-[9px] hover:border-deep-charcoal transition-colors inline-flex items-center"
                        >
                          Salin Pesan
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            patch({
                              guests: state.guests.map((x) =>
                                x.id === g.id ? { ...x, sent: true } : x,
                              ),
                            })
                            const ph = (g.phone || '').replace(/\D/g, '')
                            window.open(
                              `https://wa.me/${ph}?text=${encodeURIComponent(buildWaMsg(state, g.name))}`,
                              '_blank',
                              'noopener',
                            )
                          }}
                          className="min-h-[40px] lg:min-h-0 px-2.5 py-1 bg-forest hover:bg-deep-charcoal text-paper-low font-mono text-[9px] transition-colors inline-flex items-center"
                        >
                          Kirim WA
                        </button>
                        <button
                          type="button"
                          aria-label={`Hapus ${g.name}`}
                          onClick={() =>
                            patch({
                              guests: state.guests.filter((x) => x.id !== g.id),
                            })
                          }
                          className="min-w-[40px] min-h-[40px] lg:min-w-0 lg:min-h-0 px-2 py-1 text-terracotta hover:bg-terracotta hover:text-paper-low font-mono text-[10px] transition-colors inline-flex items-center justify-center"
                        >
                          ✕
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
