using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OmniFixLabs.Application.Services;

namespace OmniFixLabs.Api.Controllers;

[ApiController]
[Route("api/downloads")]
public class DownloadsController(DownloadTrackingService tracking) : ControllerBase
{
    public record TrackRequest(Guid ContentItemId);

    /// <summary>Anonymous, aggregate-only tracking (spec §36) — records a count, nothing about the visitor.</summary>
    [HttpPost("track")]
    public async Task<IActionResult> Track([FromBody] TrackRequest request, CancellationToken ct)
    {
        var ok = await tracking.TrackAsync(request.ContentItemId, ct);
        return ok ? NoContent() : NotFound();
    }

    [HttpGet("stats")]
    [Authorize]
    public async Task<IActionResult> Stats(CancellationToken ct) => Ok(await tracking.GetStatsAsync(ct));
}
