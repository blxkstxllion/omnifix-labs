using OmniFixLabs.Application.Interfaces;
using OmniFixLabs.Domain.Entities;

namespace OmniFixLabs.Application.Services;

public class DownloadTrackingService(IDownloadEventRepository repository, IContentRepository contentRepository)
{
    public async Task<bool> TrackAsync(Guid contentItemId, CancellationToken ct = default)
    {
        var item = await contentRepository.GetByIdAsync(contentItemId, ct);
        if (item is null) return false;

        await repository.RecordAsync(new DownloadEvent
        {
            ContentItemId = item.Id,
            ContentTitleSnapshot = item.Title,
            ContentKindSnapshot = item.Kind,
        }, ct);
        return true;
    }

    public Task<DownloadStats> GetStatsAsync(CancellationToken ct = default) => repository.GetStatsAsync(ct: ct);
}
