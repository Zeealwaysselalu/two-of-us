import { Link } from '@tanstack/react-router'
import { buildAlbumSearch } from '#/lib/album-search'
import { buildDemoSearch } from '#/lib/demo-search'
import { slugifyCouple } from '#/lib/helpers'
import { DEFAULT_STUDIO_STATE } from '#/lib/studio-state'

type Props = {
  couple: string
  theme: string
  guest?: string
  dateIso?: string
  location?: string
  className?: string
  id?: string
  'aria-label'?: string
  children: React.ReactNode
}

/** Typed Link ke /demo/$slug; sertakan couple/date/location bila bukan default. */
export function DemoLink({
  couple,
  theme,
  guest,
  dateIso = DEFAULT_STUDIO_STATE.dateIso,
  location = DEFAULT_STUDIO_STATE.location,
  className,
  id,
  'aria-label': ariaLabel,
  children,
}: Props) {
  const slug = slugifyCouple(couple)
  const search = buildDemoSearch({
    theme,
    guest,
    couple,
    dateIso,
    location,
  })
  return (
    <Link
      to="/demo/$slug"
      params={{ slug }}
      search={search}
      className={className}
      id={id}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  )
}

type AlbumProps = {
  couple: string
  dateIso?: string
  location?: string
  className?: string
  id?: string
  children: React.ReactNode
}

/** Typed Link ke /album/$slug; sertakan couple/date/location bila bukan default. */
export function AlbumLink({
  couple,
  dateIso = DEFAULT_STUDIO_STATE.dateIso,
  location = DEFAULT_STUDIO_STATE.location,
  className,
  id,
  children,
}: AlbumProps) {
  const slug = slugifyCouple(couple)
  const search = buildAlbumSearch({ couple, dateIso, location })
  return (
    <Link
      to="/album/$slug"
      params={{ slug }}
      search={search}
      className={className}
      id={id}
    >
      {children}
    </Link>
  )
}
