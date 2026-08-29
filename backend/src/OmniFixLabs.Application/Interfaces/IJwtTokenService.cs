using OmniFixLabs.Domain.Entities;

namespace OmniFixLabs.Application.Interfaces;

public interface IJwtTokenService
{
    string IssueToken(AdminUser user, out DateTime expiresAtUtc);
}
