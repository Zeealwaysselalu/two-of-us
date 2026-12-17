# AGENTS.md — Two Of Us

Rules for agents changing this repo. Read before editing.

## Stack
- TanStack Start + React 19 + TanStack Router (file-based) + Vite 8 + TypeScript + Tailwind CSS 4 (`@tailwindcss/vite`) + Nitro.
- `npm run dev` → http://localhost:3000. `npm run build` → production build + generate route tree. `npm run lint` (ESLint), `npm run check` (Prettier), `npm run format` (Prettier write + ESLint fix).
- `src/routes/` = file-based routes (file name = path; `$param` = dynamic segment). Router in `src/router.tsx`, HTML shell in `src/routes/__root.tsx`, global CSS in `src/styles.css`.

## Migration status
- Content is migrated to TanStack Start. The old single-file prototype lives in `prototype/index.html` (landing + invitation + album) as a content reference; do not change or delete it.
- Routes: `/` → landing, `/demo/$slug` → invitation (search params `theme`, `to`), `/album/$slug` → album.

## Don't
- Don't add dependencies, swap the router, or change framework unless asked.
- Don't commit/push. Collect changes; commit only when the user asks.
- Don't edit `src/routeTree.gen.ts` by hand — it is generated; run `npm run build` or `npm run generate-routes`.
- Don't change the copy language (UI copy and documentation stay in Indonesian).

## Editing rules
- New route = file in `src/routes/`. Hash routes `#/demo/...` from the prototype are no longer used in the new app.
- Imports from `src/` use the `#/*` (or `@/*`) alias.
- Tailwind 4: prototype colour/font tokens live in `@theme` in `src/styles.css` (not `tailwind.config.js`). Prototype non-utility CSS (`.inv-bg`, `.taste-btn`, etc.) lives in `src/styles.css`.
- Invitation theme = key `botani|jawa|monokrom|klasik|senja|nusantara`; colours go through CSS vars `--inv-*`, never hardcoded in JS.
- User data reaches the DOM through React children (no `dangerouslySetInnerHTML`). URL params go through `validateSearch`. .ics files: escape `\\ ; , newline`, must have `UID` + `DTSTAMP`.
- Invitation-open transition timers must be cancelled when the cover is re-pinned or the route changes (race → cover closes but the body stays invisible).
- Default couple full names are kept as long as the couple is still the default.
- ARIA: toggle buttons use `aria-pressed`; never `role="tablist"` without `role="tab"`/`tabpanel`.
- Prototype features that must not disappear in the migration: preloader, cover → "Buka Undangan", 6 themes + theme select, countdown, RSVP + wishes, gallery + lightbox, QR card + SVG download, .ics download, album (simulated upload, filters, lightbox), all studio bindings (couple, date, location, guest, theme) to the phone preview.

## Verification (required before reporting done)
1. `npm run lint` and `npm run build` exit 0.
2. `npm run dev`, open http://localhost:3000: zero console errors, the changed page renders.
3. Check desktop + mobile viewport for UI changes.

## Style
- UI copy: Indonesian, casual. Documentation (`README.md`, `docs/`): Indonesian. Commit messages: English (when commits are requested).
- Comments only for "why", one line.
