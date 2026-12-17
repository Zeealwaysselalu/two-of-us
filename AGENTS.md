# AGENTS.md — Two Of Us

Aturan untuk agent yang mengubah repo ini. Baca dulu sebelum mengedit.

## Stack
- TanStack Start + React 19 + TanStack Router (file-based) + Vite 8 + TypeScript + Tailwind CSS 4 (`@tailwindcss/vite`) + Nitro.
- `npm run dev` → http://localhost:3000. `npm run build` → build production + generate route tree. `npm run lint` (ESLint), `npm run check` (Prettier), `npm run format` (Prettier write + ESLint fix).
- `src/routes/` = rute file-based (nama file = path; `$param` = segmen dinamis). Router di `src/router.tsx`, shell HTML di `src/routes/__root.tsx`, CSS global di `src/styles.css`.

## Status migrasi
- Konten BELUM dimigrasi. Prototipe lama ada di `prototype/index.html` (landing + undangan + album, single-file). Jangan ubah/hapus file itu sampai migrasi selesai.
- Target rute: `/` → landing, `/demo/$slug` → undangan (search param `theme`, `to`), `/album/$slug` → album. `src/routes/index.tsx` masih placeholder.

## Jangan
- Jangan tambah dependency, ganti router, atau pindah framework tanpa diminta.
- Jangan commit/push. Kumpulkan perubahan; commit hanya kalau user minta.
- Jangan edit `src/routeTree.gen.ts` manual — digenerate; jalankan `npm run build` atau `npm run generate-routes`.
- Jangan ganti bahasa copy UI (Indonesia) atau dokumentasi (Indonesia).

## Aturan edit
- Rute baru = file di `src/routes/`. Rute hash `#/demo/...` dari prototipe tidak dipakai lagi di app baru.
- Import dari `src/` pakai alias `#/*` (atau `@/*`).
- Tailwind 4: token warna/font prototipe masuk ke `@theme` di `src/styles.css` (bukan `tailwind.config.js`). CSS non-utility prototipe (`.inv-bg`, `.taste-btn`, dll) pindah ke `src/styles.css`.
- Tema undangan = key `botani|jawa|monokrom|klasik|senja|nusantara`; warna lewat CSS var `--inv-*`, jangan hardcode di JS.
- Data user ke DOM lewat children React (jangan `dangerouslySetInnerHTML`). Param URL lewat `validateSearch`. File .ics: escape `\ ; , newline`, wajib ada `UID` + `DTSTAMP`.
- Timer transisi buka undangan wajib di-cancel saat cover di-pin ulang atau rute berubah (race → cover ketutup tapi body tak terlihat).
- Nama lengkap default mempelai dipertahankan selama pasangan masih default.
- ARIA: tombol toggle pakai `aria-pressed`; jangan `role="tablist"` tanpa `role="tab"`/`tabpanel`.
- Fitur prototipe yang tidak boleh hilang saat migrasi: preloader, cover → "Buka Undangan", 6 tema + select tema, countdown, RSVP + ucapan, galeri + lightbox, kartu QR + unduh SVG, unduh .ics, album (upload simulasi, filter, lightbox), semua binding studio (pasangan, tanggal, lokasi, tamu, tema) ke preview ponsel.

## Verifikasi (wajib sebelum lapor selesai)
1. `npm run lint` dan `npm run build` exit 0.
2. `npm run dev`, buka http://localhost:3000: console nol error, halaman yang diubah tampil.
3. Cek desktop + viewport mobile untuk perubahan UI.

## Gaya
- Copy UI: bahasa Indonesia, santai. Dokumentasi (`README.md`, `docs/`): bahasa Indonesia. Commit message: bahasa Inggris (kalau diminta commit).
- Komentar hanya untuk "kenapa", satu baris.
