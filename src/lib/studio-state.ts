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
  }
> = {
  editor: {
    step: '01 / 04',
    hint: 'Mode 1 dari 4 · Editor undangan',
    nextLabel: 'Lanjut ke WhatsApp →',
    nextTab: 'whatsapp',
  },
  whatsapp: {
    step: '02 / 04',
    hint: 'Mode 2 dari 4 · Pesan WhatsApp personal',
    nextLabel: 'Lanjut ke Rekap RSVP →',
    nextTab: 'rekap',
  },
  rekap: {
    step: '03 / 04',
    hint: 'Mode 3 dari 4 · Rekap RSVP real-time',
    nextLabel: 'Lanjut ke Album QR →',
    nextTab: 'album',
  },
  album: {
    step: '04 / 04',
    hint: 'Mode 4 dari 4 · Album QR tamu',
    nextLabel: 'Kembali ke Editor →',
    nextTab: 'editor',
  },
}

export const APP_TAB_ORDER: AppTab[] = ['editor', 'whatsapp', 'rekap', 'album']

export const APP_TAB_LABEL: Record<AppTab, string> = {
  editor: 'Editor',
  whatsapp: 'WhatsApp',
  rekap: 'Rekap RSVP',
  album: 'Album QR',
}

export const THEME_CHIPS: Array<{
  key: ThemeKey
  label: string
  swatch: string
}> = [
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
