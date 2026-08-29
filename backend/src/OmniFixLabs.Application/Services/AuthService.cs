using OmniFixLabs.Application.Interfaces;
using OmniFixLabs.Domain.Entities;

namespace OmniFixLabs.Application.Services;

public class AuthService(IAdminUserRepository users, IPasswordHasher hasher, IJwtTokenService tokens)
{
    /// <summary>Returns null on invalid credentials — callers should respond 401 without distinguishing "no such user" from "wrong password".</summary>
    public async Task<(string Token, DateTime ExpiresAtUtc)?> LoginAsync(string email, string password, CancellationToken ct = default)
    {
        var user = await users.GetByEmailAsync(email, ct);
        if (user is null || !hasher.Verify(password, user.PasswordHash))
            return null;

        user.LastLoginAt = DateTime.UtcNow;
        await users.SaveChangesAsync(ct);

        var token = tokens.IssueToken(user, out var expires);
        return (token, expires);
    }

    /// <summary>Used only by the seed/bootstrap step to create the first admin account.</summary>
    public async Task<AdminUser> CreateAdminAsync(string email, string password, CancellationToken ct = default)
    {
        var user = new AdminUser { Email = email, PasswordHash = hasher.Hash(password) };
        await users.AddAsync(user, ct);
        await users.SaveChangesAsync(ct);
        return user;
    }
}
