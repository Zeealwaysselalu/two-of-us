import { DEFAULT_STUDIO_STATE } from '#/lib/studio-state'

export type AlbumSearch = {
  couple?: string
  date?: string
  location?: string
}

export function validateAlbumSearch(
  search: Record<string, unknown>,
): AlbumSearch {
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
  return { couple, date, location }
}

export function resolveAlbumData(search: AlbumSearch, slug: string) {
  return {
    slug,
    couple: search.couple || DEFAULT_STUDIO_STATE.couple,
    dateIso: search.date || DEFAULT_STUDIO_STATE.dateIso,
    location: search.location || DEFAULT_STUDIO_STATE.location,
  }
}

/** Search object untuk Link — omit field default supaya URL ringkas. */
export function buildAlbumSearch(input: {
  couple: string
  dateIso: string
  location: string
}): AlbumSearch {
  const search: AlbumSearch = {}
  if (input.couple !== DEFAULT_STUDIO_STATE.couple) search.couple = input.couple
  if (input.dateIso !== DEFAULT_STUDIO_STATE.dateIso) search.date = input.dateIso
  if (input.location !== DEFAULT_STUDIO_STATE.location) {
    search.location = input.location
  }
  return search
}
