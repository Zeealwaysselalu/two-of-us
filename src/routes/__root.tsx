import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import appCss from '../styles.css?url'
import {
  OG_IMAGE,
  OG_IMAGE_ALT,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from '#/lib/seo'
import { NotFoundPage } from '#/components/NotFoundPage'

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=JetBrains+Mono:wght@400;500&family=Pinyon+Script&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap'
const MATERIAL_HREF =
  'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@200..400,0..1&display=block'

export const Route = createRootRoute({
  head: ({ matches }) => {
    const notFound = matches.some((m) => m.status === 'notFound' || m._notFound)
    const title = notFound ? 'Halaman tidak ditemukan — Two Of Us' : SITE_TITLE
    const description = notFound
      ? 'Halaman yang kamu cari tidak tersedia di Two Of Us.'
      : SITE_DESCRIPTION
    return {
      meta: [
        { charSet: 'utf-8' },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1.0',
        },
        { title },
        { name: 'description', content: description },
        {
          name: 'robots',
          content: notFound
            ? 'noindex, follow'
            : 'index, follow, max-image-preview:large',
        },
        { name: 'theme-color', content: '#f7f4ee' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: SITE_NAME },
        { property: 'og:locale', content: 'id_ID' },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:image', content: OG_IMAGE },
        { property: 'og:image:type', content: 'image/png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: OG_IMAGE_ALT },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
        { name: 'twitter:image', content: OG_IMAGE },
        { name: 'twitter:image:alt', content: OG_IMAGE_ALT },
      ],
      links: [
        { rel: 'stylesheet', href: appCss },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossOrigin: 'anonymous',
        },
        { rel: 'preconnect', href: SITE_URL },
        { rel: 'stylesheet', href: FONT_HREF },
        { rel: 'stylesheet', href: MATERIAL_HREF },
      ],
    }
  },
  notFoundComponent: NotFoundPage,
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('twoofus-intro-done')==='1'){document.documentElement.classList.add('is-ready','intro-done')}}catch(e){}",
          }}
        />
        <HeadContent />
      </head>
      <body className="bg-warm-ivory text-deep-charcoal paper-surface-grain selection:bg-terracotta/15 selection:text-deep-charcoal">
        {children}
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
