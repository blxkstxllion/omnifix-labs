using OmniFixLabs.Domain.Entities;

namespace OmniFixLabs.Application.Interfaces;

public record DownloadStats(
    int TotalDownloads,
    IReadOnlyDictionary<string, int> ByKind,
    IReadOnlyList<(Guid? ContentItemId, string Title, int Count)> MostDownloaded,
    IReadOnlyList<DownloadEvent> Recent
);

public interface IDownloadEventRepository
{
    Task RecordAsync(DownloadEvent evt, CancellationToken ct = default);
    Task<DownloadStats> GetStatsAsync(int mostDownloadedLimit = 10, int recentLimit = 20, CancellationToken ct = default);
}
