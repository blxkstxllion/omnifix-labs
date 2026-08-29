using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using OmniFixLabs.Application.Dtos;
using OmniFixLabs.Application.Services;

namespace OmniFixLabs.Api.Controllers;

[ApiController]
[Route("api/contact")]
[EnableRateLimiting("contact")]
public class ContactController(ContactService contactService) : ControllerBase
{
    [HttpPost]
    public async Task<IActionResult> Submit([FromBody] SubmitContactMessageRequest request, CancellationToken ct)
    {
        await contactService.SubmitAsync(request, ct);
        return Ok(new { message = "Thanks — your message has been received." });
    }
}
