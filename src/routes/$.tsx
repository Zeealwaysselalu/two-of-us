import { createFileRoute, notFound } from '@tanstack/react-router'
import { NotFoundPage } from '#/components/NotFoundPage'

export const Route = createFileRoute('/$')({
  beforeLoad: () => {
    throw notFound()
  },
  component: NotFoundPage,
})
