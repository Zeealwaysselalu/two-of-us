import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    nitro({
      rollupConfig: { external: [/^@sentry\//] },
      cloudflare: {
        deployConfig: true,
        nodeCompat: true,
        wrangler: {
          name: 'two-of-us',
          observability: {
            logs: {
              enabled: true,
              head_sampling_rate: 1,
              invocation_logs: true,
              persist: true,
            },
            traces: {
              enabled: true,
              head_sampling_rate: 1,
              persist: true,
            },
            issue_detection: {
              enabled: true,
            },
          },
        },
      },
    }),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
  ],
})

export default config
