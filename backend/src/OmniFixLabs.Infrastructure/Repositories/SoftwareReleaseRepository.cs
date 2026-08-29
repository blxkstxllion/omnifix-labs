using Microsoft.EntityFrameworkCore;
using OmniFixLabs.Application.Interfaces;
using OmniFixLabs.Domain.Entities;
using OmniFixLabs.Infrastructure.Persistence;

namespace OmniFixLabs.Infrastructure.Repositories;

public class SoftwareReleaseRepository(OmniFixLabsDbContext db) : ISoftwareReleaseRepository
{
    public Task<IReadOnlyList<SoftwareRelease>> GetForContentItemAsync(Guid contentItemId, CancellationToken ct = default) =>
        db.SoftwareReleases.Include(r => r.Files)
            .Where(r => r.ContentItemId == contentItemId)
            .OrderByDescending(r => r.ReleaseDate)
            .ToListAsync(ct)
            .ContinueWith(t => (IReadOnlyList<SoftwareRelease>)t.Result, ct);

    public Task<SoftwareRelease?> GetByIdAsync(Guid id, CancellationToken ct = default) =>
        db.SoftwareReleases.Include(r => r.Files).FirstOrDefaultAsync(r => r.Id == id, ct);

    public async Task AddAsync(SoftwareRelease release, CancellationToken ct = default) =>
        await db.SoftwareReleases.AddAsync(release, ct);

    public Task SaveChangesAsync(CancellationToken ct = default) => db.SaveChangesAsync(ct);
}
