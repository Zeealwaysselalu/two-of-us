import { DEFAULT_STUDIO_STATE } from '#/lib/studio-state'
import { isThemeKey } from '#/lib/themes'
import type { ThemeKey } from '#/lib/themes'

export type DemoSearch = {
  theme: ThemeKey
  to: string
  couple?: string
  date?: string
  location?: string
}

export function validateDemoSearch(
  search: Record<string, unknown>,
): DemoSearch {
  const themeRaw = typeof search.theme === 'string' ? search.theme : 'botani'
  const theme: ThemeKey = isThemeKey(themeRaw) ? themeRaw : 'botani'
  const to =
    typeof search.to === 'string' && search.to.trim()
      ? search.to.trim()
      : DEFAULT_STUDIO_STATE.guest
  const couple =
    typeof search.couple === 'string' && search.couple.trim()
      ? search.couple.trim()
      : undefined
  const date =
    typeof search.date === 'string' && search.date.trim()
      ? search.date.trim()
      : undefined
  const location =
    typeof search.location === 'string' && search.location.trim()
      ? search.location.trim()
      : undefined
  return { theme, to, couple, date, location }
}

export function resolveInvitationData(search: DemoSearch, slug: string) {
  const couple = search.couple || DEFAULT_STUDIO_STATE.couple
  const dateIso = search.date || DEFAULT_STUDIO_STATE.dateIso
  const location = search.location || DEFAULT_STUDIO_STATE.location
  return {
    slug,
    couple,
    dateIso,
    location,
    guest: search.to,
    theme: search.theme,
  }
}

/** Search object untuk Link — omit field default supaya URL ringkas. */
export function buildDemoSearch(input: {
  theme: string
  guest?: string
  couple: string
  dateIso: string
  location: string
}): DemoSearch {
  const search: DemoSearch = {
    theme: isThemeKey(input.theme) ? input.theme : 'botani',
    to: input.guest || DEFAULT_STUDIO_STATE.guest,
  }
  if (input.couple !== DEFAULT_STUDIO_STATE.couple) search.couple = input.couple
  if (input.dateIso !== DEFAULT_STUDIO_STATE.dateIso) search.date = input.dateIso
  if (input.location !== DEFAULT_STUDIO_STATE.location) {
    search.location = input.location
  }
  return search
}
