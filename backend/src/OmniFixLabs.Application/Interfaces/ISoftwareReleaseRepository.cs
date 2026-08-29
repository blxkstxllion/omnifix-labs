using OmniFixLabs.Domain.Entities;

namespace OmniFixLabs.Application.Interfaces;

public interface ISoftwareReleaseRepository
{
    Task<IReadOnlyList<SoftwareRelease>> GetForContentItemAsync(Guid contentItemId, CancellationToken ct = default);
    Task<SoftwareRelease?> GetByIdAsync(Guid id, CancellationToken ct = default);
    Task AddAsync(SoftwareRelease release, CancellationToken ct = default);
    Task SaveChangesAsync(CancellationToken ct = default);
}
