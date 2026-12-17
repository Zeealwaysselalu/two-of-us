import type { ThemeKey } from '#/lib/themes'

export type StudioState = {
  couple: string
  dateIso: string
  location: string
  guest: string
  waGuest: string
  theme: ThemeKey
}

export type AppTab = 'editor' | 'whatsapp' | 'rekap' | 'album'

export const DEFAULT_STUDIO_STATE: StudioState = {
  couple: 'Nadia & Raka',
  dateIso: '2026-11-14',
  location: 'Plataran Senayan, Jakarta',
  guest: 'Budi Santoso & Partner',
  waGuest: 'Budi Santoso & Partner',
  theme: 'botani',
}

export const APP_TAB_META: Record<
  AppTab,
  {
    step: string
    hint: string
    nextLabel: string
    nextTab: AppTab | null
    scrollRatio: number
  }
> = {
  editor: {
    step: '01 / 04',
    hint: 'Gulir ke bawah ↓ Tamu WhatsApp',
    nextLabel: 'Lanjut ↓',
    nextTab: 'whatsapp',
    scrollRatio: 0.04,
  },
  whatsapp: {
    step: '02 / 04',
    hint: 'Gulir ke bawah → Rekap RSVP',
    nextLabel: 'Lanjut ↓',
    nextTab: 'rekap',
    scrollRatio: 0.34,
  },
  rekap: {
    step: '03 / 04',
    hint: 'Gulir ke bawah → Album QR Tamu',
    nextLabel: 'Lanjut ↓',
    nextTab: 'album',
    scrollRatio: 0.64,
  },
  album: {
    step: '04 / 04',
    hint: 'Tahap 4 dari 4 · Gulir lanjut ke Koleksi Tema',
    nextLabel: 'Ke Koleksi Tema ↓',
    nextTab: null,
    scrollRatio: 0.92,
  },
}

export const APP_TAB_ORDER: AppTab[] = [
  'editor',
  'whatsapp',
  'rekap',
  'album',
]

export const THEME_CHIPS: Array<{ key: ThemeKey; label: string; swatch: string }> =
  [
    { key: 'botani', label: 'Linen Botani', swatch: '#6E7B68' },
    { key: 'jawa', label: 'Kertas Jawa', swatch: '#6B4226' },
    { key: 'monokrom', label: 'Monokrom', swatch: '#111111' },
    { key: 'klasik', label: 'Surat Klasik', swatch: '#24324A' },
    { key: 'senja', label: 'Pesisir Senja', swatch: '#A64B2A' },
    { key: 'nusantara', label: 'Nusantara', swatch: '#C69C53' },
  ]

export const WA_GUESTS = [
  'Budi Santoso & Partner',
  'Keluarga Ibu Sinta',
  'Anisa Putri',
] as const
