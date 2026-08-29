using Microsoft.EntityFrameworkCore;
using OmniFixLabs.Application.Interfaces;
using OmniFixLabs.Domain.Entities;
using OmniFixLabs.Domain.Enums;
using OmniFixLabs.Infrastructure.Persistence;

namespace OmniFixLabs.Infrastructure.Repositories;

public class ContentRepository(OmniFixLabsDbContext db) : IContentRepository
{
    public Task<ContentItem?> GetByIdAsync(Guid id, CancellationToken ct = default) =>
        db.ContentItems.Include(x => x.Releases).ThenInclude(r => r.Files)
            .Include(x => x.MediaAssets)
            .FirstOrDefaultAsync(x => x.Id == id, ct);

    public Task<ContentItem?> GetBySlugAsync(ContentKind kind, string slug, CancellationToken ct = default) =>
        db.ContentItems.Include(x => x.Releases).ThenInclude(r => r.Files)
            .Include(x => x.MediaAssets)
            .FirstOrDefaultAsync(x => x.Kind == kind && x.Slug == slug, ct);

    public async Task<(IReadOnlyList<ContentItem> Items, int Total)> QueryAsync(ContentQuery query, CancellationToken ct = default)
    {
        var q = db.ContentItems.AsQueryable();

        if (!query.IncludeDrafts) q = q.Where(x => x.Status == ContentStatus.Published);
        if (query.Kind is not null) q = q.Where(x => x.Kind == query.Kind);
        if (query.FeaturedOnly == true) q = q.Where(x => x.Featured);
        if (!string.IsNullOrWhiteSpace(query.Search))
        {
            var term = $"%{query.Search.Trim()}%";
            q = q.Where(x => EF.Functions.ILike(x.Title, term) || EF.Functions.ILike(x.Description, term));
        }

        var total = await q.CountAsync(ct);
        var items = await q.OrderByDescending(x => x.PublishedAt)
            .Skip(query.Skip).Take(query.Take)
            .ToListAsync(ct);

        return (items, total);
    }

    public Task<bool> SlugExistsAsync(ContentKind kind, string slug, Guid? excludingId = null, CancellationToken ct = default) =>
        db.ContentItems.AnyAsync(x => x.Kind == kind && x.Slug == slug && (excludingId == null || x.Id != excludingId), ct);

    public async Task AddAsync(ContentItem item, CancellationToken ct = default) =>
        await db.ContentItems.AddAsync(item, ct);

    public async Task DeleteAsync(Guid id, CancellationToken ct = default)
    {
        var item = await db.ContentItems.FindAsync([id], ct);
        if (item is not null) db.ContentItems.Remove(item);
    }

    public Task SaveChangesAsync(CancellationToken ct = default) => db.SaveChangesAsync(ct);
}
