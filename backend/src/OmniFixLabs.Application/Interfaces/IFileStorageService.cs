namespace OmniFixLabs.Application.Interfaces;

public record StoredFile(string StoragePath, long SizeBytes);

/// <summary>
/// Abstraction over where uploaded/release files actually live (spec §34).
/// The shipped implementation (Infrastructure/Storage/LocalFileStorageService)
/// writes to local disk so the project runs with zero cloud credentials;
/// swapping in an S3-compatible implementation is the entire production
/// migration — nothing above this interface changes.
/// </summary>
public interface IFileStorageService
{
    Task<StoredFile> SaveAsync(Stream content, string suggestedFileName, string contentType, CancellationToken ct = default);
    Task<Stream?> OpenReadAsync(string storagePath, CancellationToken ct = default);
    Task DeleteAsync(string storagePath, CancellationToken ct = default);
}
