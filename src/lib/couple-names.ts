import { DEFAULT_STUDIO_STATE } from '#/lib/studio-state'

export const DEFAULT_BRIDE_FULL = 'Nadia Larasati, S.Ds.'
export const DEFAULT_GROOM_FULL = 'Raka Pratama, S.Kom.'

/** Nama tampilan mempelai: default lengkap, selain itu kata pertama tiap sisi. */
export function resolveCoupleNames(couple: string) {
  if (couple === DEFAULT_STUDIO_STATE.couple) {
    return { bride: DEFAULT_BRIDE_FULL, groom: DEFAULT_GROOM_FULL }
  }
  const parts = couple
    .split('&')
    .map((s) => s.trim())
    .filter(Boolean)
  const firstWord = (s: string) => s.split(/\s+/)[0] || s
  if (parts.length >= 2) {
    return { bride: firstWord(parts[0]), groom: firstWord(parts[1]) }
  }
  return { bride: couple, groom: couple }
}
