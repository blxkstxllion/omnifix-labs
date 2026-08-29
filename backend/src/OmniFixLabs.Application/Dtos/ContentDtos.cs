using System.ComponentModel.DataAnnotations;
using OmniFixLabs.Domain.Entities;
using OmniFixLabs.Domain.Enums;

namespace OmniFixLabs.Application.Dtos;

public record ContentItemDto(
    Guid Id,
    string Kind,
    string Slug,
    string Title,
    string Description,
    List<string> Tags,
    bool Featured,
    string Status,
    string Accent,
    DateOnly PublishedAt,
    DateTime UpdatedAt,
    ContentAttributes Attributes
)
{
    public static ContentItemDto FromEntity(ContentItem item) => new(
        item.Id, item.Kind.ToString(), item.Slug, item.Title, item.Description,
        item.Tags, item.Featured, item.Status.ToString(), item.Accent,
        item.PublishedAt, item.UpdatedAt, item.Attributes
    );
}

public class CreateContentRequest
{
    [Required] public ContentKind Kind { get; set; }
    [Required, MaxLength(200)] public string Title { get; set; } = "";
    [Required, MaxLength(2000)] public string Description { get; set; } = "";
    public List<string> Tags { get; set; } = new();
    public string Accent { get; set; } = "accent";
    public ContentAttributes Attributes { get; set; } = new();
}

public class UpdateContentRequest
{
    [MaxLength(200)] public string? Title { get; set; }
    [MaxLength(2000)] public string? Description { get; set; }
    public List<string>? Tags { get; set; }
    public bool? Featured { get; set; }
    public ContentStatus? Status { get; set; }
    public string? Accent { get; set; }
    public ContentAttributes? Attributes { get; set; }
}

public class CreateReleaseRequest
{
    [Required, MaxLength(40)] public string Version { get; set; } = "";
    public List<string> Changelog { get; set; } = new();
    [Required] public Platform Platform { get; set; }
    [Required] public CpuArchitecture Architecture { get; set; }
    [Required, MaxLength(200)] public string FileName { get; set; } = "";
    [Range(0.01, 10240)] public double SizeMB { get; set; }
}
