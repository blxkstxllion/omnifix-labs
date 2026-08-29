using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OmniFixLabs.Application.Dtos;
using OmniFixLabs.Application.Interfaces;
using OmniFixLabs.Application.Services;
using OmniFixLabs.Domain.Enums;

namespace OmniFixLabs.Api.Controllers;

[ApiController]
[Route("api/content")]
public class ContentController(ContentService contentService) : ControllerBase
{
    /// <summary>Public listing — always published-only unless the caller is an authenticated admin AND asks for drafts.</summary>
    [HttpGet]
    public async Task<ActionResult<object>> Query(
        [FromQuery] ContentKind? kind,
        [FromQuery] bool? featured,
        [FromQuery] string? q,
        [FromQuery] bool includeDrafts = false,
        [FromQuery] int skip = 0,
        [FromQuery] int take = 100,
        CancellationToken ct = default)
    {
        var canSeeDrafts = includeDrafts && User.Identity?.IsAuthenticated == true;
        var (items, total) = await contentService.QueryAsync(
            new ContentQuery(kind, featured, canSeeDrafts, q, skip, Math.Clamp(take, 1, 200)), ct);

        return Ok(new { total, items = items.Select(ContentItemDto.FromEntity) });
    }

    [HttpGet("{kind}/{slug}")]
    public async Task<ActionResult<ContentItemDto>> GetBySlug(ContentKind kind, string slug, CancellationToken ct)
    {
        var item = await contentService.GetBySlugAsync(kind, slug, ct);
        if (item is null) return NotFound();
        if (item.Status != ContentStatus.Published && User.Identity?.IsAuthenticated != true) return NotFound();
        return Ok(ContentItemDto.FromEntity(item));
    }

    [HttpPost]
    [Authorize]
    public async Task<ActionResult<ContentItemDto>> Create([FromBody] CreateContentRequest request, CancellationToken ct)
    {
        var item = await contentService.CreateAsync(request, ct);
        return CreatedAtAction(nameof(GetBySlug), new { kind = item.Kind, slug = item.Slug }, ContentItemDto.FromEntity(item));
    }

    [HttpPut("{id:guid}")]
    [Authorize]
    public async Task<ActionResult<ContentItemDto>> Update(Guid id, [FromBody] UpdateContentRequest request, CancellationToken ct)
    {
        var item = await contentService.UpdateAsync(id, request, ct);
        return item is null ? NotFound() : Ok(ContentItemDto.FromEntity(item));
    }

    [HttpPost("{id:guid}/publish")]
    [Authorize]
    public async Task<ActionResult<ContentItemDto>> SetPublished(Guid id, [FromQuery] bool published = true, CancellationToken ct = default)
    {
        var item = await contentService.SetPublishedAsync(id, published, ct);
        return item is null ? NotFound() : Ok(ContentItemDto.FromEntity(item));
    }

    [HttpDelete("{id:guid}")]
    [Authorize]
    public async Task<IActionResult> Delete(Guid id, CancellationToken ct)
    {
        var deleted = await contentService.DeleteAsync(id, ct);
        return deleted ? NoContent() : NotFound();
    }
}
