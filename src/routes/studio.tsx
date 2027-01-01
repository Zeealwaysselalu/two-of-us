import { createFileRoute } from '@tanstack/react-router'
import { BrandPreloader } from '#/components/BrandPreloader'
import { Footer } from '#/components/landing/Footer'
import { Navbar } from '#/components/landing/Navbar'
import { StudioDashboard } from '#/components/studio/dashboard/StudioDashboard'
import { useLenis } from '#/hooks/useLenis'
import { OG_IMAGE, OG_IMAGE_ALT, SITE_NAME, SITE_URL } from '#/lib/seo'

const STUDIO_TITLE =
  'Studio — Coba Editor, WhatsApp, RSVP & Album QR | Two Of Us'
const STUDIO_DESCRIPTION =
  'Jelajahi ruang kerja undangan digital Two Of Us: editor undangan, pesan WhatsApp, rekap RSVP, dan QR Album tamu dalam satu simulasi.'

export const Route = createFileRoute('/studio')({
  head: () => ({
    meta: [
      { title: STUDIO_TITLE },
      { name: 'description', content: STUDIO_DESCRIPTION },
      { property: 'og:title', content: STUDIO_TITLE },
      { property: 'og:description', content: STUDIO_DESCRIPTION },
      { property: 'og:url', content: `${SITE_URL}/studio` },
      { property: 'og:image', content: OG_IMAGE },
      { property: 'og:image:alt', content: OG_IMAGE_ALT },
      { name: 'twitter:title', content: STUDIO_TITLE },
      { name: 'twitter:description', content: STUDIO_DESCRIPTION },
      { name: 'twitter:image', content: OG_IMAGE },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/studio` }],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: STUDIO_TITLE,
          description: STUDIO_DESCRIPTION,
          url: `${SITE_URL}/studio`,
          isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
        }),
      },
    ],
  }),
  component: StudioPage,
})

function StudioPage() {
  const lenisRef = useLenis()
  return (
    <>
      <BrandPreloader lenisRef={lenisRef} />
      <div id="page-studio" className="min-h-[100dvh] flex flex-col">
        <Navbar pageLinks lenisRef={lenisRef} />
        <main className="flex-1 flex flex-col">
          <StudioDashboard lenisRef={lenisRef} />
        </main>
        <Footer lenisRef={lenisRef} />
      </div>
    </>
  )
}
