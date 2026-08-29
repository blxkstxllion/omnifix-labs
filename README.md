# Omni Fix Labs

Kwesi Agyapong's personal creative-technology site: software, CAD/engineering work, design,
generative audio, publications, and resources, plus a real admin CMS behind it. Built to the
full spec (`prompt.txt`) as the actual site, not a phased-down prototype — see §57 of the
spec ("there is no separate Phase 1/Phase 2").

```
frontend/       React + TypeScript + Vite + Tailwind — the public site and admin CMS
backend/        ASP.NET Core 8 + EF Core + PostgreSQL — the real API and database
dev-scripts/    Playwright scripts used to screenshot/exercise the frontend during build
                (not part of the shipped app — dev tooling only)
screenshots/    Screenshots of every page, captured during development, for a quick look
                without running anything
```

## Quick look without installing anything

Open any file in `screenshots/` — every public page and every admin screen was captured with
a real headless browser against a real production build. Or open the hosted live preview
(link provided alongside this zip) — it's the actual built frontend running in your browser,
against the same localStorage-backed content store described below.

## Running it for real

**Frontend** (works standalone, no backend required — see `frontend/README.md` for what
"standalone" means and what it doesn't fake):

```bash
cd frontend
npm install
npm run dev
```

**Backend** (needs PostgreSQL + a real `dotnet restore` — see `backend/README.md`, including
two things you should read before your first run: no migration is checked in yet, and the
secrets in `appsettings.json` are placeholders):

```bash
cd backend
dotnet restore
dotnet ef migrations add InitialCreate -p src/OmniFixLabs.Infrastructure -s src/OmniFixLabs.Api
dotnet ef database update -p src/OmniFixLabs.Infrastructure -s src/OmniFixLabs.Api
dotnet run --project src/OmniFixLabs.Api
```

Wire the two together by pointing `frontend/src/lib/content-store.ts` at the backend's
`/api/content` endpoints instead of `localStorage` — the store's public interface was built
so that's a contained, described change (see the comments at the top of that file).

## Why a build note belongs in a README

This was built inside a sandboxed environment with an outbound network allowlist that
includes npm/PyPI/crates.io but **not** `api.nuget.org`. That's why:

- The frontend was built, linted, and verified end-to-end with a real headless browser
  (screenshots in `screenshots/`, including a real file download and the admin content
  flow) — you're getting a genuinely tested build there.
- The backend's `Domain` and `Application` layers (zero external packages) were compiled
  and verified in-sandbox. `Infrastructure` and `Api` (EF Core, Npgsql, Swashbuckle) are
  complete, idiomatic source that could not be restored or compiled here — your first
  `dotnet restore && dotnet build` on a normal machine is genuinely the first compiler pass
  that code gets. I'd rather tell you that plainly than claim a "tested" backend it wasn't
  possible to test here.

Everything else in this README and the two project READMEs describes what's actually there,
not aspirationally.

## Content model

One shared shape (`ContentItem` in the backend / the `AnyContent` union in the frontend)
covers every kind — software, design, CAD drawings, audio, publications, resources, and
technical/engineering case studies — with a kind-specific `attributes` bag rather than seven
separate tables/types, per the spec's content model (§30). Both frontend and backend mirror
this shape independently (`frontend/src/types/content.ts`,
`backend/src/OmniFixLabs.Domain/Entities/ContentAttributes.cs`) so each can be understood on
its own.

## Source control

This directory is a real git repository (`git log` for history) — push it to GitHub
(referenced as the intended host in the spec, §31) with:

```bash
git remote add origin <your-repo-url>
git push -u origin main
```
