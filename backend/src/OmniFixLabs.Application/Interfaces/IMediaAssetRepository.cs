using OmniFixLabs.Domain.Entities;

namespace OmniFixLabs.Application.Interfaces;

public interface IMediaAssetRepository
{
    Task<IReadOnlyList<MediaAsset>> GetForContentItemAsync(Guid contentItemId, CancellationToken ct = default);
    Task<MediaAsset?> GetByIdAsync(Guid id, CancellationToken ct = default);
    Task AddAsync(MediaAsset asset, CancellationToken ct = default);
    Task DeleteAsync(Guid id, CancellationToken ct = default);
    Task SaveChangesAsync(CancellationToken ct = default);
}
