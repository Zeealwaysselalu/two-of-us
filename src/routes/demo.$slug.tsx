import { createFileRoute } from '@tanstack/react-router'
import { InvitationPage } from '#/components/invitation/InvitationPage'
import {
  resolveInvitationData,
  validateDemoSearch,
} from '#/lib/demo-search'

export const Route = createFileRoute('/demo/$slug')({
  validateSearch: validateDemoSearch,
  component: DemoInvitationRoute,
})

function DemoInvitationRoute() {
  const { slug } = Route.useParams()
  const search = Route.useSearch()
  const data = resolveInvitationData(search, slug)
  return <InvitationPage data={data} />
}
