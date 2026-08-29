using Microsoft.Extensions.Options;
using OmniFixLabs.Application.Interfaces;

namespace OmniFixLabs.Infrastructure.Storage;

public class FileStorageOptions
{
    /// <summary>
    /// Root directory for uploaded files, kept OUTSIDE wwwroot on purpose — nothing under
    /// here is served directly by static file middleware. Files only become reachable
    /// through the download/media controllers, which check IsPublished first (spec §38).
    /// </summary>
    public string RootPath { get; set; } = "storage";
}

/// <summary>
/// Local-disk implementation of <see cref="IFileStorageService"/> — the whole point of the
/// interface is that this is the only class that changes when moving to S3/Azure Blob/GCS
/// in production; every controller and service depends on the interface, never this type.
/// </summary>
public class LocalFileStorageService(IOptions<FileStorageOptions> options) : IFileStorageService
{
    private readonly string _root = options.Value.RootPath;

    public async Task<StoredFile> SaveAsync(Stream content, string suggestedFileName, string contentType, CancellationToken ct = default)
    {
        Directory.CreateDirectory(_root);
        var safeName = SanitizeFileName(suggestedFileName);
        var storagePath = Path.Combine(DateTime.UtcNow.ToString("yyyy/MM"), $"{Guid.NewGuid():N}-{safeName}");
        var fullPath = Path.Combine(_root, storagePath);
        Directory.CreateDirectory(Path.GetDirectoryName(fullPath)!);

        await using var fileStream = File.Create(fullPath);
        await content.CopyToAsync(fileStream, ct);

        return new StoredFile(storagePath.Replace('\\', '/'), fileStream.Length);
    }

    public Task<Stream?> OpenReadAsync(string storagePath, CancellationToken ct = default)
    {
        var fullPath = Path.Combine(_root, storagePath);
        if (!File.Exists(fullPath)) return Task.FromResult<Stream?>(null);
        return Task.FromResult<Stream?>(File.OpenRead(fullPath));
    }

    public Task DeleteAsync(string storagePath, CancellationToken ct = default)
    {
        var fullPath = Path.Combine(_root, storagePath);
        if (File.Exists(fullPath)) File.Delete(fullPath);
        return Task.CompletedTask;
    }

    /// <summary>Never trust a client-supplied filename directly (spec §38) — strip path separators and traversal sequences.</summary>
    private static string SanitizeFileName(string name)
    {
        var fileName = Path.GetFileName(name);
        foreach (var c in Path.GetInvalidFileNameChars())
            fileName = fileName.Replace(c, '_');
        return string.IsNullOrWhiteSpace(fileName) ? "file" : fileName;
    }
}
