using System.Security.Cryptography;
using System.Text;
using System.Text.Json;

namespace OmniFixLabs.Infrastructure.Auth;

public record JwtValidationResult(bool IsValid, Guid? UserId, string? Email, string? Role);

/// <summary>
/// Minimal, dependency-free HS256 JWT encoder/decoder built on System.Security.Cryptography
/// and System.Text.Json (both BCL). Avoids the System.IdentityModel.Tokens.Jwt +
/// Microsoft.AspNetCore.Authentication.JwtBearer NuGet packages entirely — reasonable for
/// one self-issued, self-validated token type with no external identity provider involved.
/// Swap this for the standard JwtBearer middleware if the project later needs OIDC/SSO.
/// </summary>
public static class JwtCodec
{
    public static string Issue(Guid userId, string email, string role, string secret, TimeSpan lifetime, out DateTime expiresAtUtc)
    {
        var now = DateTimeOffset.UtcNow;
        expiresAtUtc = now.Add(lifetime).UtcDateTime;

        var header = Base64UrlEncode(JsonSerializer.SerializeToUtf8Bytes(new { alg = "HS256", typ = "JWT" }));
        var payload = Base64UrlEncode(JsonSerializer.SerializeToUtf8Bytes(new
        {
            sub = userId.ToString(),
            email,
            role,
            iat = now.ToUnixTimeSeconds(),
            exp = new DateTimeOffset(expiresAtUtc, TimeSpan.Zero).ToUnixTimeSeconds(),
        }));

        var signature = Sign($"{header}.{payload}", secret);
        return $"{header}.{payload}.{signature}";
    }

    public static JwtValidationResult Validate(string token, string secret)
    {
        var parts = token.Split('.');
        if (parts.Length != 3) return new JwtValidationResult(false, null, null, null);

        var expectedSignature = Sign($"{parts[0]}.{parts[1]}", secret);
        if (!CryptographicOperations.FixedTimeEquals(Encoding.ASCII.GetBytes(expectedSignature), Encoding.ASCII.GetBytes(parts[2])))
            return new JwtValidationResult(false, null, null, null);

        using var doc = JsonDocument.Parse(Base64UrlDecode(parts[1]));
        var root = doc.RootElement;
        var expUnix = root.GetProperty("exp").GetInt64();
        if (DateTimeOffset.UtcNow.ToUnixTimeSeconds() > expUnix)
            return new JwtValidationResult(false, null, null, null);

        var userId = Guid.Parse(root.GetProperty("sub").GetString()!);
        var email = root.GetProperty("email").GetString();
        var role = root.GetProperty("role").GetString();
        return new JwtValidationResult(true, userId, email, role);
    }

    private static string Sign(string data, string secret)
    {
        using var hmac = new HMACSHA256(Encoding.UTF8.GetBytes(secret));
        return Base64UrlEncode(hmac.ComputeHash(Encoding.UTF8.GetBytes(data)));
    }

    private static string Base64UrlEncode(byte[] bytes) =>
        Convert.ToBase64String(bytes).TrimEnd('=').Replace('+', '-').Replace('/', '_');

    private static byte[] Base64UrlDecode(string input)
    {
        var padded = input.Replace('-', '+').Replace('_', '/');
        switch (padded.Length % 4)
        {
            case 2: padded += "=="; break;
            case 3: padded += "="; break;
        }
        return Convert.FromBase64String(padded);
    }
}
