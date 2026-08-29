using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OmniFixLabs.Application.Dtos;
using OmniFixLabs.Application.Interfaces;
using OmniFixLabs.Domain.Entities;

namespace OmniFixLabs.Api.Controllers;

[ApiController]
[Route("api/software/{contentItemId:guid}/releases")]
public class ReleasesController(ISoftwareReleaseRepository releases, IContentRepository content) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<SoftwareRelease>>> GetAll(Guid contentItemId, CancellationToken ct)
    {
        var item = await content.GetByIdAsync(contentItemId, ct);
        if (item is null) return NotFound();
        return Ok(await releases.GetForContentItemAsync(contentItemId, ct));
    }

    /// <summary>Publishing a new version is always an explicit admin action (spec §35/§38).</summary>
    [HttpPost]
    [Authorize]
    public async Task<ActionResult<SoftwareRelease>> Create(Guid contentItemId, [FromBody] CreateReleaseRequest request, CancellationToken ct)
    {
        var item = await content.GetByIdAsync(contentItemId, ct);
        if (item is null) return NotFound();

        var release = new SoftwareRelease
        {
            ContentItemId = contentItemId,
            Version = request.Version,
            ReleaseDate = DateOnly.FromDateTime(DateTime.UtcNow),
            Changelog = request.Changelog,
            IsCurrent = true,
            Files = new List<ReleaseFile>
            {
                new()
                {
                    Platform = request.Platform,
                    Architecture = request.Architecture,
                    FileName = request.FileName,
                    SizeMB = request.SizeMB,
                    IsPublished = false, // an admin must publish the uploaded file separately (spec §38)
                },
            },
        };

        await releases.AddAsync(release, ct);
        await releases.SaveChangesAsync(ct);
        return CreatedAtAction(nameof(GetAll), new { contentItemId }, release);
    }
}
