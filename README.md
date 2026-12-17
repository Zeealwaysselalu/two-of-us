# Two Of Us

Landing page, demo undangan digital, dan album QR. Stack: TanStack Start (React 19, TanStack Router file-based, Vite 8, TypeScript, Tailwind CSS 4, Nitro).

## Status

Scaffold TanStack Start sudah jalan, konten belum dimigrasi. Prototipe lama (single-file HTML) ada di `prototype/index.html` sebagai sumber konten.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

| Script            | Fungsi                                         |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Vite dev server di port 3000                   |
| `npm run build`   | Build production (Nitro) + generate route tree |
| `npm run preview` | Preview hasil build                            |
| `npm run lint`    | ESLint                                         |
| `npm run check`   | Prettier check                                 |
| `npm run format`  | Prettier write + ESLint fix                    |

## Struktur

- `src/routes/` — rute file-based (`__root.tsx` shell, `index.tsx` placeholder)
- `src/router.tsx` — router instance
- `src/styles.css` — Tailwind 4 (`@import "tailwindcss"`) + CSS global
- `prototype/index.html` — prototipe lama, belum dimigrasi
- `docs/` — catatan tugas
- `AGENTS.md` — aturan agent (wajib baca sebelum edit)
