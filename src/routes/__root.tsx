import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import appCss from '../styles.css?url'

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=JetBrains+Mono:wght@400;500&family=Pinyon+Script&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap'
const MATERIAL_HREF =
  'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@200..400,0..1&display=block'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1.0',
      },
      {
        title:
          'Two Of Us — Website Undangan Pernikahan Hemat & Album Foto QR',
      },
      {
        name: 'description',
        content:
          'Platform pembuat website undangan pernikahan siap pakai untuk pasangan berbudget minim. Mulai Rp 49.000 sekali bayar, dilengkapi fitur Scan QR Album Foto Bersama tamu.',
      },
      {
        property: 'og:title',
        content:
          'Two Of Us — Undangan Digital Hemat & Album Foto QR Bersama',
      },
      {
        property: 'og:description',
        content:
          'Pilih template undangan siap pakai, kirim link personal WhatsApp, dan kumpulkan foto bareng tamu lewat scan QR ke satu tautan album bersama.',
      },
      { property: 'og:type', content: 'website' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      { rel: 'stylesheet', href: FONT_HREF },
      { rel: 'stylesheet', href: MATERIAL_HREF },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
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
