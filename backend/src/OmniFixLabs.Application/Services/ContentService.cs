using OmniFixLabs.Application.Dtos;
using OmniFixLabs.Application.Interfaces;
using OmniFixLabs.Domain.Entities;
using OmniFixLabs.Domain.Enums;

namespace OmniFixLabs.Application.Services;

/// <summary>Orchestrates content CRUD + publish rules. Controllers depend on this, not the repository directly.</summary>
public class ContentService(IContentRepository repository)
{
    public Task<(IReadOnlyList<ContentItem> Items, int Total)> QueryAsync(ContentQuery query, CancellationToken ct = default)
        => repository.QueryAsync(query, ct);

    public Task<ContentItem?> GetBySlugAsync(ContentKind kind, string slug, CancellationToken ct = default)
        => repository.GetBySlugAsync(kind, slug, ct);

    public async Task<ContentItem> CreateAsync(CreateContentRequest request, CancellationToken ct = default)
    {
        var slug = SlugService.Slugify(request.Title);
        var suffix = 1;
        var candidate = slug;
        while (await repository.SlugExistsAsync(request.Kind, candidate, ct: ct))
            candidate = $"{slug}-{++suffix}";

        var item = new ContentItem
        {
            Kind = request.Kind,
            Slug = candidate,
            Title = request.Title,
            Description = request.Description,
            Tags = request.Tags,
            Accent = request.Accent,
            Attributes = request.Attributes,
            Status = ContentStatus.Draft,
            PublishedAt = DateOnly.FromDateTime(DateTime.UtcNow),
        };
        await repository.AddAsync(item, ct);
        await repository.SaveChangesAsync(ct);
        return item;
    }

    public async Task<ContentItem?> UpdateAsync(Guid id, UpdateContentRequest request, CancellationToken ct = default)
    {
        var item = await repository.GetByIdAsync(id, ct);
        if (item is null) return null;

        if (request.Title is not null) item.Title = request.Title;
        if (request.Description is not null) item.Description = request.Description;
        if (request.Tags is not null) item.Tags = request.Tags;
        if (request.Featured is not null) item.Featured = request.Featured.Value;
        if (request.Status is not null) item.Status = request.Status.Value;
        if (request.Accent is not null) item.Accent = request.Accent;
        if (request.Attributes is not null) item.Attributes = request.Attributes;
        item.Touch();

        await repository.SaveChangesAsync(ct);
        return item;
    }

    public async Task<bool> DeleteAsync(Guid id, CancellationToken ct = default)
    {
        var item = await repository.GetByIdAsync(id, ct);
        if (item is null) return false;
        await repository.DeleteAsync(id, ct);
        await repository.SaveChangesAsync(ct);
        return true;
    }

    public async Task<ContentItem?> SetPublishedAsync(Guid id, bool published, CancellationToken ct = default)
    {
        var item = await repository.GetByIdAsync(id, ct);
        if (item is null) return null;
        item.Status = published ? ContentStatus.Published : ContentStatus.Draft;
        item.Touch();
        await repository.SaveChangesAsync(ct);
        return item;
    }
}
