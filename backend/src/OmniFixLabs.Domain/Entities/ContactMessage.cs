using OmniFixLabs.Domain.Enums;

namespace OmniFixLabs.Domain.Entities;

/// <summary>A submission from the public Contact page (spec §28).</summary>
public class ContactMessage
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Name { get; set; } = "";
    public string Email { get; set; } = "";
    public string Subject { get; set; } = "";
    public string Message { get; set; } = "";
    public DateTime SubmittedAt { get; set; } = DateTime.UtcNow;
    public ContactMessageStatus Status { get; set; } = ContactMessageStatus.New;
}
