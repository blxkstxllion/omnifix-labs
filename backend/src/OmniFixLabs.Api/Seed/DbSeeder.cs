using Microsoft.EntityFrameworkCore;
using OmniFixLabs.Application.Interfaces;
using OmniFixLabs.Domain.Entities;
using OmniFixLabs.Domain.Enums;
using OmniFixLabs.Infrastructure.Persistence;

namespace OmniFixLabs.Api.Seed;

/// <summary>
/// First-run bootstrap: applies pending EF Core migrations, then makes sure a single
/// admin account exists so the CMS is reachable on a fresh database (spec §37), and
/// drops in a handful of real (non-lorem-ipsum) content items so the public site and
/// admin dashboard aren't empty the first time this runs against a clean database.
/// Everything here is idempotent — safe to run on every startup.
/// </summary>
public static class DbSeeder
{
    public static async Task SeedAsync(IServiceProvider services, IConfiguration config, ILogger logger, CancellationToken ct = default)
    {
        using var scope = services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<OmniFixLabsDbContext>();

        try
        {
            await db.Database.MigrateAsync(ct);
        }
        catch (Exception ex)
        {
            // Don't crash the whole app if the database isn't reachable yet (e.g. first
            // local run before `dotnet ef database update`) — log loudly and continue,
            // since the API is otherwise useless without a DB but this keeps the failure
            // mode honest instead of masking it.
            logger.LogError(ex, "Database migration failed at startup — has `dotnet ef database update` been run, and is ConnectionStrings:Default correct?");
            return;
        }

        await SeedAdminAsync(db, config, scope.ServiceProvider.GetRequiredService<IPasswordHasher>(), logger, ct);
        await SeedContentAsync(db, ct);
    }

    private static async Task SeedAdminAsync(OmniFixLabsDbContext db, IConfiguration config, IPasswordHasher hasher, ILogger logger, CancellationToken ct)
    {
        if (await db.AdminUsers.AnyAsync(ct)) return;

        var email = config["Seed:AdminEmail"] ?? "kwesi@omnifixlabs.dev";
        var password = config["Seed:AdminPassword"];

        if (string.IsNullOrWhiteSpace(password))
        {
            // Never invent and silently store a guessable default admin password.
            // Generate one, print it once, and require it be changed/rotated via
            // Seed:AdminPassword (env var Seed__AdminPassword) on subsequent runs.
            password = Convert.ToHexString(System.Security.Cryptography.RandomNumberGenerator.GetBytes(9));
            logger.LogWarning(
                "No Seed:AdminPassword configured — generated a one-time bootstrap admin password. " +
                "Login: {Email} / {Password}  ** Save this now and set Seed:AdminPassword (or change it via the admin UI) — it will not be shown again. **",
                email, password);
        }

        db.AdminUsers.Add(new AdminUser
        {
            Email = email,
            PasswordHash = hasher.Hash(password),
            Role = AdminRole.Admin,
        });
        await db.SaveChangesAsync(ct);
    }

    private static async Task SeedContentAsync(OmniFixLabsDbContext db, CancellationToken ct)
    {
        if (await db.ContentItems.AnyAsync(ct)) return;

        var today = DateOnly.FromDateTime(DateTime.UtcNow);

        db.ContentItems.AddRange(
            new ContentItem
            {
                Kind = ContentKind.Software,
                Slug = "limspulse",
                Title = "LIMSPulse",
                Description = "A lightweight LIMS companion that watches sample queues and flags turnaround-time breaches before they become a problem.",
                Tags = ["LIMS", "metallurgy", "lab-ops", "desktop"],
                Featured = true,
                Status = ContentStatus.Published,
                Accent = "amber",
                PublishedAt = today.AddDays(-120),
                Attributes = new ContentAttributes
                {
                    Category = "Laboratory Tools",
                    Tagline = "Know a breach is coming before it happens.",
                    Platforms = ["Windows", "Linux"],
                    StatusBadge = "Active",
                    Features =
                    [
                        new FeatureRef { Title = "TAT monitoring", Description = "Live turnaround-time tracking per sample, per test method." },
                        new FeatureRef { Title = "LIMS polling", Description = "Reads from common LIMS export formats on a schedule — no vendor API required." },
                    ],
                    Installation = ["Download the release for your platform", "Unzip and run limspulse.exe / ./limspulse", "Point it at your LIMS export folder"],
                    GithubUrl = "https://github.com/kagyapong/limspulse",
                },
            },
            new ContentItem
            {
                Kind = ContentKind.Cad,
                Slug = "sample-fixture-jig-v3",
                Title = "Tensile Sample Fixture Jig, Rev C",
                Description = "A machinable fixture jig for holding sub-size tensile specimens during prep, dimensioned for a manual mill.",
                Tags = ["CAD", "metallurgy", "fixtures", "manufacturing"],
                Featured = false,
                Status = ContentStatus.Published,
                Accent = "blue",
                PublishedAt = today.AddDays(-45),
                Attributes = new ContentAttributes
                {
                    Discipline = "Mechanical",
                    CadSoftware = ["SolidWorks", "AutoCAD"],
                    Downloadable = true,
                    FileSizeMB = 2.4,
                },
            },
            new ContentItem
            {
                Kind = ContentKind.Audio,
                Slug = "furnace-room",
                Title = "Furnace Room",
                Description = "A slow, metallic-textured instrumental built around a sampled anneal-furnace hum.",
                Tags = ["ambient", "instrumental", "generative"],
                Featured = true,
                Status = ContentStatus.Published,
                Accent = "violet",
                PublishedAt = today.AddDays(-10),
                Attributes = new ContentAttributes
                {
                    Genre = "Ambient",
                    Bpm = 68,
                    Key = "D minor",
                    DurationSeconds = 184,
                    License = "CC BY-NC 4.0",
                },
            }
        );

        await db.SaveChangesAsync(ct);
    }
}
