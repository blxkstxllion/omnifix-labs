using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using OmniFixLabs.Application.Dtos;
using OmniFixLabs.Application.Services;

namespace OmniFixLabs.Api.Controllers;

[ApiController]
[Route("api/auth")]
[EnableRateLimiting("auth")] // slow down credential-guessing (spec §37)
public class AuthController(AuthService authService) : ControllerBase
{
    [HttpPost("login")]
    public async Task<ActionResult<LoginResponse>> Login([FromBody] LoginRequest request, CancellationToken ct)
    {
        var result = await authService.LoginAsync(request.Email, request.Password, ct);
        if (result is null) return Unauthorized(new { message = "Invalid email or password." });

        return Ok(new LoginResponse(result.Value.Token, result.Value.ExpiresAtUtc, request.Email));
    }
}
