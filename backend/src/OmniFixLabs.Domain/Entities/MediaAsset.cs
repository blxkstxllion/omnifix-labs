namespace OmniFixLabs.Domain.Entities;

/// <summary>
/// A screenshot, CAD render or other media file attached to a content item
/// (spec §32 media management, §34 object storage, §38 upload security).
/// </summary>
public class MediaAsset
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid ContentItemId { get; set; }
    public ContentItem? ContentItem { get; set; }

    public string FileName { get; set; } = "";
    public string ContentType { get; set; } = "";
    public long SizeBytes { get; set; }
    public string StoragePath { get; set; } = "";
    public DateTime UploadedAt { get; set; } = DateTime.UtcNow;
    public bool IsPublished { get; set; }
    public Guid? UploadedByAdminUserId { get; set; }
}
