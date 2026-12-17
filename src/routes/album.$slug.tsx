import { createFileRoute } from '@tanstack/react-router'
import { AlbumPage } from '#/components/album/AlbumPage'
import {
  resolveAlbumData,
  validateAlbumSearch,
} from '#/lib/album-search'

export const Route = createFileRoute('/album/$slug')({
  validateSearch: validateAlbumSearch,
  component: AlbumRoute,
})

function AlbumRoute() {
  const { slug } = Route.useParams()
  const search = Route.useSearch()
  const data = resolveAlbumData(search, slug)
  return <AlbumPage data={data} />
}
