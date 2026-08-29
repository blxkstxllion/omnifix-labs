using OmniFixLabs.Domain.Enums;

namespace OmniFixLabs.Domain.Entities;

/// <summary>Role-based admin account (spec §37). Password is stored as a PBKDF2 hash — see PasswordHasher in Infrastructure.</summary>
public class AdminUser
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Email { get; set; } = "";
    public string PasswordHash { get; set; } = "";
    public AdminRole Role { get; set; } = AdminRole.Admin;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? LastLoginAt { get; set; }
}
