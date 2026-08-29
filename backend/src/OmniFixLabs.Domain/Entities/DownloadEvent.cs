using OmniFixLabs.Domain.Enums;

namespace OmniFixLabs.Domain.Entities;

/// <summary>
/// An anonymous, aggregated download record (spec §36) — deliberately
/// carries no IP address, user agent or other identifying information.
/// ContentTitle/Kind are snapshotted so analytics survive content deletion.
/// </summary>
public class DownloadEvent
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid? ContentItemId { get; set; }
    public string ContentTitleSnapshot { get; set; } = "";
    public ContentKind ContentKindSnapshot { get; set; }
    public DateTime Timestamp { get; set; } = DateTime.UtcNow;
}
