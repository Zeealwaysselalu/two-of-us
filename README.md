# Two Of Us

Landing page, demo undangan digital, dan album QR. Stack: TanStack Start (React 19, TanStack Router file-based, Vite 8, TypeScript, Tailwind CSS 4, Nitro).

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

| Script | Fungsi |
| --- | --- |
| `npm run dev` | Vite dev server di port 3000 |
| `npm run build` | Build production (Nitro) + generate route tree |
| `npm run preview` | Preview hasil build |
| `npm run lint` | ESLint |
| `npm run check` | Prettier check |
| `npm run format` | Prettier write + ESLint fix |

## Rute

| Path | Halaman | Search param |
| --- | --- | --- |
| `/` | Landing + studio (4 tab) + brand preloader | – |
| `/demo/$slug` | Undangan (cover, isi, RSVP, galeri, .ics) | `theme`, `to`, `couple`, `date`, `location` (opsional) |
| `/album/$slug` | Album foto bersama | `couple`, `date`, `location` (opsional) |

Tema: `botani`, `jawa`, `monokrom`, `klasik`, `senja`, `nusantara` (`src/lib/themes.ts`).

## Struktur

- `src/routes/` — rute file-based (`index.tsx`, `demo.$slug.tsx`, `album.$slug.tsx`)
- `src/components/landing/`, `src/components/invitation/`, `src/components/album/` — komponen halaman
- `src/lib/` — state studio, tema, helper, .ics, data album
- `src/hooks/` — Lenis, scroll reveal, audio synth
- `src/styles.css` — Tailwind 4 (`@theme` token + CSS prototipe)
- `prototype/index.html` — prototipe asli (referensi, tidak dipakai app)
- `docs/` — catatan tugas (gitignored)
- `AGENTS.md` — aturan agent (wajib baca sebelum edit)
