using OmniFixLabs.Domain.Entities;
using OmniFixLabs.Domain.Enums;

namespace OmniFixLabs.Application.Interfaces;

public record ContentQuery(
    ContentKind? Kind = null,
    bool? FeaturedOnly = null,
    bool IncludeDrafts = false,
    string? Search = null,
    int Skip = 0,
    int Take = 100
);

public interface IContentRepository
{
    Task<ContentItem?> GetByIdAsync(Guid id, CancellationToken ct = default);
    Task<ContentItem?> GetBySlugAsync(ContentKind kind, string slug, CancellationToken ct = default);
    Task<(IReadOnlyList<ContentItem> Items, int Total)> QueryAsync(ContentQuery query, CancellationToken ct = default);
    Task<bool> SlugExistsAsync(ContentKind kind, string slug, Guid? excludingId = null, CancellationToken ct = default);
    Task AddAsync(ContentItem item, CancellationToken ct = default);
    Task DeleteAsync(Guid id, CancellationToken ct = default);
    Task SaveChangesAsync(CancellationToken ct = default);
}
