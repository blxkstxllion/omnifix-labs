namespace OmniFixLabs.Domain.Entities;

/// <summary>A published (or draft) version of a Software content item — spec §35.</summary>
public class SoftwareRelease
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid ContentItemId { get; set; }
    public ContentItem? ContentItem { get; set; }

    public string Version { get; set; } = "";
    public DateOnly ReleaseDate { get; set; }
    public List<string> Changelog { get; set; } = new();
    public bool IsCurrent { get; set; }

    public List<ReleaseFile> Files { get; set; } = new();
}
