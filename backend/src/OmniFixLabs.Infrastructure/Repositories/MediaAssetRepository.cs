using Microsoft.EntityFrameworkCore;
using OmniFixLabs.Application.Interfaces;
using OmniFixLabs.Domain.Entities;
using OmniFixLabs.Infrastructure.Persistence;

namespace OmniFixLabs.Infrastructure.Repositories;

public class MediaAssetRepository(OmniFixLabsDbContext db) : IMediaAssetRepository
{
    public async Task<IReadOnlyList<MediaAsset>> GetForContentItemAsync(Guid contentItemId, CancellationToken ct = default) =>
        await db.MediaAssets.Where(m => m.ContentItemId == contentItemId).OrderByDescending(m => m.UploadedAt).ToListAsync(ct);

    public Task<MediaAsset?> GetByIdAsync(Guid id, CancellationToken ct = default) =>
        db.MediaAssets.FirstOrDefaultAsync(m => m.Id == id, ct);

    public async Task AddAsync(MediaAsset asset, CancellationToken ct = default) =>
        await db.MediaAssets.AddAsync(asset, ct);

    public async Task DeleteAsync(Guid id, CancellationToken ct = default)
    {
        var asset = await db.MediaAssets.FindAsync([id], ct);
        if (asset is not null) db.MediaAssets.Remove(asset);
    }

    public Task SaveChangesAsync(CancellationToken ct = default) => db.SaveChangesAsync(ct);
}
