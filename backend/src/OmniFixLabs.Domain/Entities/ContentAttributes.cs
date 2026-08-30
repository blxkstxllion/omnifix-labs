namespace OmniFixLabs.Domain.Entities;

/// <summary>
/// Kind-specific fields for a <see cref="ContentItem"/>, stored as a single
/// jsonb column (mapped via EF Core's owned-JSON support in Infrastructure).
/// Only the properties relevant to the item's <see cref="ContentItem.Kind"/>
/// are populated — this mirrors the frontend's per-kind TypeScript
/// interfaces (types/content.ts) without needing eight separate tables for
/// what is fundamentally one content model with varying shape.
/// </summary>
public class ContentAttributes
{
    // Software
    public string? Category { get; set; }
    public string? Tagline { get; set; }
    public List<string> Platforms { get; set; } = new();
    public string? StatusBadge { get; set; } // Active | Beta | Archived
    public List<ScreenshotRef> Screenshots { get; set; } = new();
    public List<FeatureRef> Features { get; set; } = new();
    public List<RequirementRef> Requirements { get; set; } = new();
    public List<string> Installation { get; set; } = new();
    public string? GithubUrl { get; set; }
    public string? DocsUrl { get; set; }
    public string? LiveUrl { get; set; }
    /// <summary>Direct link to a real, externally-hosted installer (e.g. an app that ships its
    /// own APK/EXE from its own server, like The Shop Keeper's /downloads/ path) - distinct
    /// from SoftwareRelease/ReleaseFile, which model a file this site itself stores and serves
    /// (not yet wired to a real upload/download endpoint). Null for projects with nothing to
    /// install outside the browser.</summary>
    public string? AndroidDownloadUrl { get; set; }
    public string? WindowsDownloadUrl { get; set; }
    public string? Architecture { get; set; }
    public string? Security { get; set; }
    public string? DevStory { get; set; }

    // Design
    public List<string> Tools { get; set; } = new();
    public int? ImageCount { get; set; }
    public string? ProcessConcept { get; set; }
    public string? ProcessSteps { get; set; }
    public string? ProcessResult { get; set; }

    // CAD
    public string? Discipline { get; set; }
    public List<string> CadSoftware { get; set; } = new();
    public bool? Downloadable { get; set; }
    public double? FileSizeMB { get; set; }

    // Audio
    public string? Genre { get; set; }
    public int? Bpm { get; set; }
    public string? Key { get; set; }
    public int? DurationSeconds { get; set; }
    public string? License { get; set; }

    // Publication
    public string? Author { get; set; }
    public string? Format { get; set; }
    public int? Pages { get; set; }
    public bool? Free { get; set; }
    public List<string> TableOfContents { get; set; } = new();

    // Resource
    public string? ResourceType { get; set; }

    // Technical / Engineering case studies
    public string? Problem { get; set; }
    public string? Approach { get; set; }
    public List<string> Technology { get; set; } = new();
    public string? Result { get; set; }
}

public class ScreenshotRef
{
    public string Alt { get; set; } = "";
    public string? Caption { get; set; }
    public string? MediaAssetId { get; set; }
}

public class FeatureRef
{
    public string Title { get; set; } = "";
    public string Description { get; set; } = "";
}

public class RequirementRef
{
    public string Label { get; set; } = "";
    public string Value { get; set; } = "";
}
