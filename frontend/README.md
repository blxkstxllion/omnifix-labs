# Omni Fix Labs — frontend

React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + React Router v7. This is the public site and the admin CMS for [omnifixlabs.dev](https://omnifixlabs.dev) (see the root `README.md` for the full picture, including the backend).

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
```

```bash
npm run build     # type-checks (tsc -b) then builds to dist/
npm run preview   # serve the production build locally
```

## What's genuinely live vs. what's a preview build

This frontend can run two ways:

1. **Standalone (what `npm run dev` gives you out of the box).** There is no backend configured, so the app seeds itself from the sample data in `src/data/*.ts` into a `localStorage`-backed "live content store" (`src/lib/content-store.ts`). The admin CMS (`/admin`) genuinely reads and writes that store — creating, editing, publishing, and deleting content really works and really persists (in your browser's `localStorage`), it just isn't backed by the real database yet. This is what lets you evaluate the entire CMS UX without standing up PostgreSQL first.
2. **Connected to the real API.** Point the app at the ASP.NET Core backend (see `../backend/README.md`) and swap the calls in `src/lib/content-store.ts` for `fetch()` calls against `/api/content` etc. The store's public interface (`getAllContent`, `updateItem`, `addItem`, ...) is deliberately shaped so this is a contained change — every page and admin screen consumes the store through that interface, never `localStorage` directly.

Two things are intentionally **not real files/audio**, and say so in the UI:
- Audio playback (`/audio/:slug`) is a **generative Web Audio preview** synthesized from each track's tempo/key/genre — not the mixed/mastered file. Labeled as such on the page.
- Generative SVG artwork (deterministic per item, seeded PRNG) stands in for photography/screenshots rather than using stock images, per the project's own content guidelines.

The Contact form (`/contact`) makes a real `fetch('/api/contact')` call. Without a backend running it will genuinely fail — the failure state is real, with a `mailto:` fallback, not a faked success.

## Structure

- `src/pages/` — all public routes + `src/pages/admin/` for the CMS
- `src/components/` — `ui/` (buttons, inputs, modal, badges...), `cards/` (per-content-kind cards), layout (`Nav`, `Footer`, `AudioPlayerBar`)
- `src/lib/` — content store, admin auth, audio synthesis/playback, downloads, toasts, formatting
- `src/data/` — sample content and the `seedContent()` used to initialize the store
- `src/types/content.ts` — the content model shared conceptually with the backend's `ContentItem`/`ContentAttributes`

## Admin

Visit `/admin/login`. In the standalone build, the admin auth is also a local stand-in (`src/lib/admin-auth.tsx`) — wire it to `POST /api/auth/login` for the real thing.

## Storage access is never assumed to work

`src/lib/safe-storage.ts` wraps `localStorage`/`sessionStorage` so that a restricted context — private browsing, a storage-partitioned embed, a sandboxed iframe without `allow-same-origin` — degrades to an in-memory fallback for that page load instead of throwing and crashing the whole app. `content-store.ts`, `media-store.ts`, and `admin-auth.tsx` all go through it rather than the global objects directly.

## Single-file preview build

`vite.config.artifact.ts` + `src/main.artifact.tsx` + `index.artifact.html` produce a single self-contained HTML file (`npx vite build --config vite.config.artifact.ts` → `dist-artifact/`) for embedding the whole app in a context that can only serve one file, like a chat preview. It swaps `BrowserRouter` for `MemoryRouter` since a sandboxed preview iframe has an opaque origin where React Router's URL-based history throws. This build isn't part of the real deployment — it exists solely to make the app viewable somewhere that can't serve `dist/`'s multiple chunked assets.
