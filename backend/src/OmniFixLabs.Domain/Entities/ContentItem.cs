using OmniFixLabs.Domain.Enums;

namespace OmniFixLabs.Domain.Entities;

/// <summary>
/// The single storage shape for every content type in the Lab (spec §30):
/// Project/Software/Design/CADDrawing/Audio/Publication/Resource all share
/// these common fields; <see cref="Attributes"/> carries whatever is
/// specific to <see cref="Kind"/>. See ContentAttributes for the rationale.
/// </summary>
public class ContentItem
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public ContentKind Kind { get; set; }
    public string Slug { get; set; } = "";
    public string Title { get; set; } = "";
    public string Description { get; set; } = "";
    public List<string> Tags { get; set; } = new();
    public bool Featured { get; set; }
    public ContentStatus Status { get; set; } = ContentStatus.Draft;
    public string Accent { get; set; } = "accent";

    public DateOnly PublishedAt { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    public ContentAttributes Attributes { get; set; } = new();

    public List<SoftwareRelease> Releases { get; set; } = new();
    public List<MediaAsset> MediaAssets { get; set; } = new();

    public void Touch() => UpdatedAt = DateTime.UtcNow;
}
