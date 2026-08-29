using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using OmniFixLabs.Domain.Entities;

namespace OmniFixLabs.Infrastructure.Persistence.Configurations;

public class SoftwareReleaseConfiguration : IEntityTypeConfiguration<SoftwareRelease>
{
    public void Configure(EntityTypeBuilder<SoftwareRelease> builder)
    {
        builder.ToTable("software_releases");
        builder.HasKey(x => x.Id);
        builder.Property(x => x.Version).HasMaxLength(40).IsRequired();
        builder.Property(x => x.Changelog).HasColumnType("text[]");
        builder.HasIndex(x => new { x.ContentItemId, x.Version }).IsUnique();

        builder.HasMany(x => x.Files)
            .WithOne(f => f.SoftwareRelease)
            .HasForeignKey(f => f.SoftwareReleaseId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}

public class ReleaseFileConfiguration : IEntityTypeConfiguration<ReleaseFile>
{
    public void Configure(EntityTypeBuilder<ReleaseFile> builder)
    {
        builder.ToTable("release_files");
        builder.HasKey(x => x.Id);
        builder.Property(x => x.Platform).HasConversion<string>().HasMaxLength(20);
        builder.Property(x => x.Architecture).HasConversion<string>().HasMaxLength(20);
        builder.Property(x => x.FileName).HasMaxLength(255).IsRequired();
    }
}
