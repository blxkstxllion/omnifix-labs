using Microsoft.EntityFrameworkCore;
using OmniFixLabs.Application.Interfaces;
using OmniFixLabs.Domain.Entities;
using OmniFixLabs.Infrastructure.Persistence;

namespace OmniFixLabs.Infrastructure.Repositories;

public class DownloadEventRepository(OmniFixLabsDbContext db) : IDownloadEventRepository
{
    public async Task RecordAsync(DownloadEvent evt, CancellationToken ct = default)
    {
        await db.DownloadEvents.AddAsync(evt, ct);
        await db.SaveChangesAsync(ct);
    }

    public async Task<DownloadStats> GetStatsAsync(int mostDownloadedLimit = 10, int recentLimit = 20, CancellationToken ct = default)
    {
        var total = await db.DownloadEvents.CountAsync(ct);

        var byKind = await db.DownloadEvents
            .GroupBy(e => e.ContentKindSnapshot)
            .Select(g => new { Kind = g.Key.ToString(), Count = g.Count() })
            .ToListAsync(ct);

        var mostDownloaded = await db.DownloadEvents
            .Where(e => e.ContentItemId != null)
            .GroupBy(e => new { e.ContentItemId, e.ContentTitleSnapshot })
            .Select(g => new { g.Key.ContentItemId, g.Key.ContentTitleSnapshot, Count = g.Count() })
            .OrderByDescending(x => x.Count)
            .Take(mostDownloadedLimit)
            .ToListAsync(ct);

        var recent = await db.DownloadEvents
            .OrderByDescending(e => e.Timestamp)
            .Take(recentLimit)
            .ToListAsync(ct);

        return new DownloadStats(
            total,
            byKind.ToDictionary(x => x.Kind, x => x.Count),
            mostDownloaded.Select(x => (x.ContentItemId, x.ContentTitleSnapshot, x.Count)).ToList(),
            recent
        );
    }
}
