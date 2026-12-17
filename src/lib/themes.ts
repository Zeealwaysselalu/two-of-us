export type ThemeKey =
  | 'botani'
  | 'jawa'
  | 'monokrom'
  | 'klasik'
  | 'senja'
  | 'nusantara'

export type InvTheme = {
  label: string
  bg: string
  surface: string
  surfaceAlt: string
  ink: string
  muted: string
  accent: string
  accentSoft: string
  border: string
  btnBg: string
  btnText: string
}

export const INV_THEMES: Record<ThemeKey, InvTheme> = {
  botani: {
    label: 'LINEN BOTANI',
    bg: '#F7F4EE',
    surface: '#FAF8F4',
    surfaceAlt: '#EFEAE0',
    ink: '#1C1A17',
    muted: '#666059',
    accent: '#9C4428',
    accentSoft: '#365341',
    border: '#DDD6C9',
    btnBg: '#1C1A17',
    btnText: '#F7F4EE',
  },
  jawa: {
    label: 'KERTAS JAWA',
    bg: '#F4EFE4',
    surface: '#FBF7EE',
    surfaceAlt: '#EAE0CE',
    ink: '#2A1E17',
    muted: '#7A6655',
    accent: '#6B4226',
    accentSoft: '#8A5A36',
    border: '#D5C3AA',
    btnBg: '#4A3020',
    btnText: '#FBF7EE',
  },
  monokrom: {
    label: 'MONOKROM EDITORIAL',
    bg: '#FAFAFA',
    surface: '#FFFFFF',
    surfaceAlt: '#F0F0F0',
    ink: '#111111',
    muted: '#555555',
    accent: '#111111',
    accentSoft: '#333333',
    border: '#D4D4D4',
    btnBg: '#111111',
    btnText: '#FAFAFA',
  },
  klasik: {
    label: 'SURAT KLASIK',
    bg: '#F8F8F6',
    surface: '#FFFFFF',
    surfaceAlt: '#EEEEEB',
    ink: '#1D2533',
    muted: '#647082',
    accent: '#24324A',
    accentSoft: '#4A5D7A',
    border: '#D4D7DC',
    btnBg: '#24324A',
    btnText: '#FFFFFF',
  },
  senja: {
    label: 'PESISIR SENJA',
    bg: '#F8EFE6',
    surface: '#FDF8F2',
    surfaceAlt: '#EFE0D0',
    ink: '#3A2218',
    muted: '#8B5D47',
    accent: '#A64B2A',
    accentSoft: '#B96A45',
    border: '#E2C8B3',
    btnBg: '#A64B2A',
    btnText: '#FDF8F2',
  },
  nusantara: {
    label: 'NUSANTARA MODERN',
    bg: '#1B1917',
    surface: '#24211E',
    surfaceAlt: '#2E2A26',
    ink: '#F5EFE6',
    muted: '#B8AFA3',
    accent: '#C69C53',
    accentSoft: '#D7B575',
    border: '#3F3933',
    btnBg: '#C69C53',
    btnText: '#1B1917',
  },
}

export const THEME_KEYS = Object.keys(INV_THEMES) as ThemeKey[]

export function isThemeKey(value: string): value is ThemeKey {
  return value in INV_THEMES
}

export function applyInvitationThemeVars(
  el: HTMLElement | null,
  themeKey: ThemeKey,
) {
  if (!el) return
  const t = INV_THEMES[themeKey]
  el.style.setProperty('--inv-bg', t.bg)
  el.style.setProperty('--inv-surface', t.surface)
  el.style.setProperty('--inv-surface-alt', t.surfaceAlt)
  el.style.setProperty('--inv-ink', t.ink)
  el.style.setProperty('--inv-muted', t.muted)
  el.style.setProperty('--inv-accent', t.accent)
  el.style.setProperty('--inv-accent-soft', t.accentSoft)
  el.style.setProperty('--inv-border', t.border)
  el.style.setProperty('--inv-btn-bg', t.btnBg)
  el.style.setProperty('--inv-btn-text', t.btnText)
}
