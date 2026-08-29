using Microsoft.Extensions.Options;
using OmniFixLabs.Application.Interfaces;
using OmniFixLabs.Domain.Entities;

namespace OmniFixLabs.Infrastructure.Auth;

public class HmacJwtTokenService(IOptions<JwtOptions> options) : IJwtTokenService
{
    public string IssueToken(AdminUser user, out DateTime expiresAtUtc) =>
        JwtCodec.Issue(user.Id, user.Email, user.Role.ToString(), options.Value.Secret, TimeSpan.FromHours(options.Value.LifetimeHours), out expiresAtUtc);
}
