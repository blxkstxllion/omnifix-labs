using System.Security.Claims;
using System.Text.Encodings.Web;
using Microsoft.AspNetCore.Authentication;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using OmniFixLabs.Infrastructure.Auth;

namespace OmniFixLabs.Api.Auth;

public class ApiTokenAuthenticationSchemeOptions : AuthenticationSchemeOptions
{
    public const string SchemeName = "ApiToken";
}

/// <summary>
/// Validates the bearer token issued by <see cref="HmacJwtTokenService"/>. Written against
/// Microsoft.AspNetCore.Authentication (shared framework) directly instead of the
/// JwtBearer package — see JwtCodec for why.
/// </summary>
public class ApiTokenAuthenticationHandler(
    IOptionsMonitor<ApiTokenAuthenticationSchemeOptions> options,
    ILoggerFactory logger,
    UrlEncoder encoder,
    IOptions<JwtOptions> jwtOptions
) : AuthenticationHandler<ApiTokenAuthenticationSchemeOptions>(options, logger, encoder)
{
    protected override Task<AuthenticateResult> HandleAuthenticateAsync()
    {
        var header = Request.Headers.Authorization.ToString();
        if (string.IsNullOrWhiteSpace(header) || !header.StartsWith("Bearer ", StringComparison.OrdinalIgnoreCase))
            return Task.FromResult(AuthenticateResult.NoResult());

        var token = header["Bearer ".Length..].Trim();
        var result = JwtCodec.Validate(token, jwtOptions.Value.Secret);
        if (!result.IsValid || result.UserId is null)
            return Task.FromResult(AuthenticateResult.Fail("Invalid or expired token."));

        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, result.UserId.Value.ToString()),
            new Claim(ClaimTypes.Email, result.Email ?? ""),
            new Claim(ClaimTypes.Role, result.Role ?? "Admin"),
        };
        var identity = new ClaimsIdentity(claims, ApiTokenAuthenticationSchemeOptions.SchemeName);
        var ticket = new AuthenticationTicket(new ClaimsPrincipal(identity), ApiTokenAuthenticationSchemeOptions.SchemeName);
        return Task.FromResult(AuthenticateResult.Success(ticket));
    }
}
