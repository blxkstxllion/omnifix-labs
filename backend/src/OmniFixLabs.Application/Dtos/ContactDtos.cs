using System.ComponentModel.DataAnnotations;

namespace OmniFixLabs.Application.Dtos;

public class SubmitContactMessageRequest
{
    [Required, MaxLength(100)] public string Name { get; set; } = "";
    [Required, EmailAddress, MaxLength(200)] public string Email { get; set; } = "";
    [Required, MaxLength(140)] public string Subject { get; set; } = "";
    [Required, MaxLength(2000)] public string Message { get; set; } = "";
}
