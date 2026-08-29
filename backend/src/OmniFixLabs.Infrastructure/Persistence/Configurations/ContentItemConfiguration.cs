using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using OmniFixLabs.Domain.Entities;

namespace OmniFixLabs.Infrastructure.Persistence.Configurations;

public class ContentItemConfiguration : IEntityTypeConfiguration<ContentItem>
{
    public void Configure(EntityTypeBuilder<ContentItem> builder)
    {
        builder.ToTable("content_items");
        builder.HasKey(x => x.Id);

        builder.Property(x => x.Kind).HasConversion<string>().HasMaxLength(20).IsRequired();
        builder.Property(x => x.Slug).HasMaxLength(200).IsRequired();
        builder.Property(x => x.Title).HasMaxLength(200).IsRequired();
        builder.Property(x => x.Description).HasMaxLength(4000).IsRequired();
        builder.Property(x => x.Status).HasConversion<string>().HasMaxLength(20);
        builder.Property(x => x.Accent).HasMaxLength(20);

        // Postgres native text[] for tags — enables fast @> / && tag queries via GIN index.
        builder.Property(x => x.Tags).HasColumnType("text[]");
        builder.HasIndex(x => x.Tags).HasMethod("GIN");

        builder.HasIndex(x => new { x.Kind, x.Slug }).IsUnique();
        builder.HasIndex(x => new { x.Kind, x.Status, x.Featured });

        // Kind-specific fields as a single jsonb column (EF Core 8 owned-JSON mapping).
        builder.OwnsOne(x => x.Attributes, attr =>
        {
            attr.ToJson();
            attr.OwnsMany(a => a.Screenshots);
            attr.OwnsMany(a => a.Features);
            attr.OwnsMany(a => a.Requirements);
        });

        builder.HasMany(x => x.Releases)
            .WithOne(r => r.ContentItem)
            .HasForeignKey(r => r.ContentItemId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany(x => x.MediaAssets)
            .WithOne(m => m.ContentItem)
            .HasForeignKey(m => m.ContentItemId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
