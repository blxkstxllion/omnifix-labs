using Microsoft.EntityFrameworkCore;
using OmniFixLabs.Domain.Entities;

namespace OmniFixLabs.Infrastructure.Persistence;

public class OmniFixLabsDbContext(DbContextOptions<OmniFixLabsDbContext> options) : DbContext(options)
{
    public DbSet<ContentItem> ContentItems => Set<ContentItem>();
    public DbSet<SoftwareRelease> SoftwareReleases => Set<SoftwareRelease>();
    public DbSet<ReleaseFile> ReleaseFiles => Set<ReleaseFile>();
    public DbSet<MediaAsset> MediaAssets => Set<MediaAsset>();
    public DbSet<DownloadEvent> DownloadEvents => Set<DownloadEvent>();
    public DbSet<AdminUser> AdminUsers => Set<AdminUser>();
    public DbSet<ContactMessage> ContactMessages => Set<ContactMessage>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(OmniFixLabsDbContext).Assembly);
        base.OnModelCreating(modelBuilder);
    }
}
