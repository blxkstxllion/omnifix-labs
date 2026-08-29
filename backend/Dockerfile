# syntax=docker/dockerfile:1

# ---- base: shared restore layer -------------------------------------------
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS base
WORKDIR /src

COPY OmniFixLabs.sln ./
COPY src/OmniFixLabs.Domain/OmniFixLabs.Domain.csproj src/OmniFixLabs.Domain/
COPY src/OmniFixLabs.Application/OmniFixLabs.Application.csproj src/OmniFixLabs.Application/
COPY src/OmniFixLabs.Infrastructure/OmniFixLabs.Infrastructure.csproj src/OmniFixLabs.Infrastructure/
COPY src/OmniFixLabs.Api/OmniFixLabs.Api.csproj src/OmniFixLabs.Api/
RUN dotnet restore OmniFixLabs.sln

COPY . .

# ---- build: compile + publish for production -------------------------------
FROM base AS build
WORKDIR /src/src/OmniFixLabs.Api
RUN dotnet publish -c Release -o /app/publish --no-restore

# ---- final: minimal ASP.NET runtime image, non-root ------------------------
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app

RUN addgroup --system --gid 1000 omnifixlabs \
    && adduser --system --uid 1000 --ingroup omnifixlabs --shell /bin/false omnifixlabs \
    && apt-get update \
    && apt-get install -y --no-install-recommends curl \
    && rm -rf /var/lib/apt/lists/*

COPY --from=build --chown=omnifixlabs:omnifixlabs /app/publish .

# Pre-create the storage mount point owned by the app user before the volume is ever
# attached - Docker copies a fresh named volume's initial content/ownership from whatever
# already exists at the mount path in the image, so without this the volume ends up
# root-owned and LocalFileStorageService's Directory.CreateDirectory() throws
# UnauthorizedAccessException the first time anything is uploaded.
RUN mkdir -p /app/storage && chown -R omnifixlabs:omnifixlabs /app/storage

USER omnifixlabs
ENV ASPNETCORE_URLS=http://+:8080 \
    ASPNETCORE_ENVIRONMENT=Production \
    DOTNET_EnableDiagnostics=0
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
    CMD curl -f http://127.0.0.1:8080/health/live || exit 1

ENTRYPOINT ["dotnet", "OmniFixLabs.Api.dll"]
