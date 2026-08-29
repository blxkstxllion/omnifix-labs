namespace OmniFixLabs.Infrastructure.Auth;

public class JwtOptions
{
    /// <summary>Must be set via environment variable / user-secrets in every real deployment — never committed (spec §37).</summary>
    public string Secret { get; set; } = "";
    public int LifetimeHours { get; set; } = 12;
}
