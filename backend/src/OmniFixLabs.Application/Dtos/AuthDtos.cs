using System.ComponentModel.DataAnnotations;

namespace OmniFixLabs.Application.Dtos;

public class LoginRequest
{
    [Required, EmailAddress] public string Email { get; set; } = "";
    [Required, MinLength(8)] public string Password { get; set; } = "";
}

public record LoginResponse(string Token, DateTime ExpiresAtUtc, string Email);
