using OmniFixLabs.Domain.Enums;

namespace OmniFixLabs.Domain.Entities;

/// <summary>
/// A downloadable installer for one platform/architecture. <see cref="IsPublished"/>
/// gates public visibility independently of upload — an admin-uploaded
/// executable is never public until explicitly published (spec §38).
/// </summary>
public class ReleaseFile
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid SoftwareReleaseId { get; set; }
    public SoftwareRelease? SoftwareRelease { get; set; }

    public Platform Platform { get; set; }
    public CpuArchitecture Architecture { get; set; }
    public string FileName { get; set; } = "";
    public double SizeMB { get; set; }

    /// <summary>Path within the private file store (see IFileStorageService) — never a public URL directly.</summary>
    public string? StoragePath { get; set; }
    public string? ContentType { get; set; }
    public bool IsPublished { get; set; }
    public int DownloadCount { get; set; }
}
