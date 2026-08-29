using Microsoft.AspNetCore.Mvc;
using OmniFixLabs.Application.Dtos;
using OmniFixLabs.Application.Interfaces;
using OmniFixLabs.Application.Services;

namespace OmniFixLabs.Api.Controllers;

[ApiController]
[Route("api/search")]
public class SearchController(ContentService contentService) : ControllerBase
{
    /// <summary>Global search across every content kind (spec §29).</summary>
    [HttpGet]
    public async Task<IActionResult> Search([FromQuery] string q, [FromQuery] int take = 50, CancellationToken ct = default)
    {
        if (string.IsNullOrWhiteSpace(q)) return Ok(new { total = 0, items = Array.Empty<object>() });

        var (items, total) = await contentService.QueryAsync(new ContentQuery(Search: q, Take: Math.Clamp(take, 1, 100)), ct);
        return Ok(new { total, items = items.Select(ContentItemDto.FromEntity) });
    }
}
