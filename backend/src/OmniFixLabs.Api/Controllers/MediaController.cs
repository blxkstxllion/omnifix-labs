using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OmniFixLabs.Application.Interfaces;
using OmniFixLabs.Domain.Entities;

namespace OmniFixLabs.Api.Controllers;

[ApiController]
[Route("api/media")]
[Authorize] // the whole media pipeline is an admin capability (spec §32)
public class MediaController(IMediaAssetRepository mediaRepository, IContentRepository contentRepository, IFileStorageService storage) : ControllerBase
{
    // Allow-list, not a deny-list (spec §38) — anything else is rejected regardless of claimed content type.
    private static readonly Dictionary<string, string[]> AllowedTypes = new(StringComparer.OrdinalIgnoreCase)
    {
        [".png"] = ["image/png"],
        [".jpg"] = ["image/jpeg"],
        [".jpeg"] = ["image/jpeg"],
        [".webp"] = ["image/webp"],
        [".pdf"] = ["application/pdf"],
        [".dwg"] = ["application/acad", "image/vnd.dwg", "application/octet-stream"],
        [".dxf"] = ["application/dxf", "image/vnd.dxf", "application/octet-stream"],
    };
    private const long MaxSizeBytes = 50 * 1024 * 1024; // 50MB per upload (spec §37/§38)

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<MediaAsset>>> GetForContent([FromQuery] Guid contentItemId, CancellationToken ct) =>
        Ok(await mediaRepository.GetForContentItemAsync(contentItemId, ct));

    /// <summary>Streams the raw file - the one anonymous-accessible action on this controller,
    /// since published screenshots/renders are meant to be viewed by any site visitor, not just
    /// admins. Unpublished assets 404 for anonymous callers (spec §38) rather than leaking.</summary>
    [HttpGet("{id:guid}/file")]
    [AllowAnonymous]
    public async Task<IActionResult> GetFile(Guid id, CancellationToken ct)
    {
        var asset = await mediaRepository.GetByIdAsync(id, ct);
        if (asset is null) return NotFound();
        if (!asset.IsPublished && User.Identity?.IsAuthenticated != true) return NotFound();

        var stream = await storage.OpenReadAsync(asset.StoragePath, ct);
        if (stream is null) return NotFound();

        Response.Headers.CacheControl = "public, max-age=31536000, immutable";
        return File(stream, asset.ContentType, asset.FileName);
    }

    [HttpPost("upload")]
    [RequestSizeLimit(MaxSizeBytes)]
    public async Task<ActionResult<MediaAsset>> Upload([FromForm] Guid contentItemId, IFormFile file, CancellationToken ct)
    {
        var item = await contentRepository.GetByIdAsync(contentItemId, ct);
        if (item is null) return NotFound("Content item not found.");

        if (file.Length == 0) return BadRequest("Empty file.");
        if (file.Length > MaxSizeBytes) return BadRequest("File exceeds the 50MB upload limit.");

        var ext = Path.GetExtension(file.FileName);
        if (!AllowedTypes.TryGetValue(ext, out var allowedMimeTypes))
            return BadRequest($"File extension '{ext}' is not allowed.");
        if (!allowedMimeTypes.Contains(file.ContentType, StringComparer.OrdinalIgnoreCase))
            return BadRequest($"Content-Type '{file.ContentType}' does not match extension '{ext}'.");

        await using var stream = file.OpenReadStream();
        var stored = await storage.SaveAsync(stream, file.FileName, file.ContentType, ct);

        var asset = new MediaAsset
        {
            ContentItemId = contentItemId,
            FileName = Path.GetFileName(file.FileName),
            ContentType = file.ContentType,
            SizeBytes = stored.SizeBytes,
            StoragePath = stored.StoragePath,
            IsPublished = false, // publishing is a separate explicit step (spec §38)
        };
        await mediaRepository.AddAsync(asset, ct);
        await mediaRepository.SaveChangesAsync(ct);
        return CreatedAtAction(nameof(GetForContent), new { contentItemId }, asset);
    }

    [HttpPost("{id:guid}/publish")]
    public async Task<IActionResult> Publish(Guid id, [FromQuery] bool published = true, CancellationToken ct = default)
    {
        var asset = await mediaRepository.GetByIdAsync(id, ct);
        if (asset is null) return NotFound();
        asset.IsPublished = published;
        await mediaRepository.SaveChangesAsync(ct);
        return NoContent();
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id, CancellationToken ct)
    {
        var asset = await mediaRepository.GetByIdAsync(id, ct);
        if (asset is null) return NotFound();
        await storage.DeleteAsync(asset.StoragePath, ct);
        await mediaRepository.DeleteAsync(id, ct);
        await mediaRepository.SaveChangesAsync(ct);
        return NoContent();
    }
}
