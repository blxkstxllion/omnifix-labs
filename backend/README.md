# Omni Fix Labs — backend

ASP.NET Core 8 Web API, Clean/Layered architecture, EF Core 8 + Npgsql (PostgreSQL).

```
src/
  OmniFixLabs.Domain          entities + enums, zero dependencies
  OmniFixLabs.Application     interfaces, DTOs, services — depends only on Domain
  OmniFixLabs.Infrastructure  EF Core DbContext, repositories, Postgres, local file storage,
                               hand-rolled JWT + PBKDF2 auth
  OmniFixLabs.Api             controllers, Program.cs, appsettings, DB seeder
```

`Domain` and `Application` have **no external NuGet packages at all** — everything else in
the solution depends only on the .NET base class library and the ASP.NET Core shared
framework. `Infrastructure` is the only project with real package references
(`Microsoft.EntityFrameworkCore`, `Npgsql.EntityFrameworkCore.PostgreSQL`,
`Microsoft.EntityFrameworkCore.Design`), and `Api` adds one more (`Swashbuckle.AspNetCore`
for `/swagger`). Auth (JWT issuing/validation, PBKDF2 password hashing) is hand-rolled on
`System.Security.Cryptography` / `Microsoft.AspNetCore.Authentication` rather than pulling
in `Microsoft.AspNetCore.Authentication.JwtBearer` or ASP.NET Core Identity — see the
comments in `OmniFixLabs.Infrastructure/Auth/` for why. This keeps the dependency surface
about as small as a real Postgres-backed API with real auth can be.

## Prerequisites

- .NET 8 SDK
- PostgreSQL 14+ (local install, or `docker run -e POSTGRES_PASSWORD=postgres -p 5432:5432 postgres:16`)
- The [`dotnet-ef`](https://learn.microsoft.com/ef/core/cli/dotnet) tool: `dotnet tool install --global dotnet-ef`

## First run

```bash
cd backend

# 1. Restore & build (needs real internet access to nuget.org — see note below)
dotnet restore
dotnet build

# 2. Point at your database. Either edit src/OmniFixLabs.Api/appsettings.Development.json,
#    or export an env var (the double-underscore is ASP.NET Core's nested-config convention):
export ConnectionStrings__Default="Host=localhost;Port=5432;Database=omnifixlabs;Username=postgres;Password=postgres"

# 3. Create the initial migration (none is checked in — see note below) and apply it
dotnet ef migrations add InitialCreate -p src/OmniFixLabs.Infrastructure -s src/OmniFixLabs.Api
dotnet ef database update -p src/OmniFixLabs.Infrastructure -s src/OmniFixLabs.Api

# 4. Run
dotnet run --project src/OmniFixLabs.Api
# → http://localhost:5116/swagger
```

On first run against an empty database, `DbSeeder` (in `src/OmniFixLabs.Api/Seed/`) creates
one bootstrap admin account and a handful of real sample content items so the site and CMS
aren't empty. If you haven't set `Seed:AdminEmail` / `Seed:AdminPassword`, it generates a
one-time random password and **prints it once to the console log** — copy it from there and
change it after logging in. This runs automatically every time the app starts; it's a no-op
once an admin user already exists.

## Two honest limitations to know about before you run this

**No migration is checked in.** This backend was built in a sandboxed environment with no
network access to `api.nuget.org`, so `dotnet ef migrations add` could never actually be run
here — `Domain` and `Application` were compiled and verified in-sandbox (zero external
packages), but `Infrastructure` and `Api` (which need EF Core/Npgsql/Swashbuckle) were
written but could not be restored or build-verified in this session. Everything is real,
idiomatic EF Core against the schema implied by `OmniFixLabsDbContext` and the
`Configurations/` classes — but step 3 above, generating and reviewing the first migration,
is the first real compiler pass this code will get, and you should treat that as true first-run
verification, not a formality.

**Secrets are placeholders.** `appsettings.json` ships with an empty `Jwt:Secret` and a
`ConnectionStrings:Default` with a `CHANGE_ME` password — by design, so nothing real is
committed. Set real values via environment variables (`Jwt__Secret`,
`ConnectionStrings__Default`) or `dotnet user-secrets` before deploying anywhere reachable
from the internet. `appsettings.Development.json` has a throwaway local-only secret so `dotnet run`
works out of the box for local development against a local Postgres.

## Auth

`POST /api/auth/login` → JWT bearer token (`Jwt:LifetimeHours`, default 12h). Send it as
`Authorization: Bearer <token>` on every endpoint marked `[Authorize]` — content, release,
and media mutation, download stats. Public read endpoints (browsing published content,
search, downloading published files, submitting the contact form) need no token.

## File storage

Uploaded media/release files are written under `FileStorage:RootPath` (default `storage/`,
outside `wwwroot` on purpose — nothing there is served directly; everything goes through the
media/downloads controllers, which check `IsPublished` first). Swap
`LocalFileStorageService` for an S3/Azure Blob/GCS implementation of `IFileStorageService`
when you're ready to move off local disk — every other layer depends only on the interface.
