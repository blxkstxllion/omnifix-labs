using OmniFixLabs.Application.Dtos;
using OmniFixLabs.Application.Interfaces;
using OmniFixLabs.Domain.Entities;

namespace OmniFixLabs.Application.Services;

public class ContactService(IContactMessageRepository repository)
{
    public async Task<ContactMessage> SubmitAsync(SubmitContactMessageRequest request, CancellationToken ct = default)
    {
        var message = new ContactMessage
        {
            Name = request.Name.Trim(),
            Email = request.Email.Trim(),
            Subject = request.Subject.Trim(),
            Message = request.Message.Trim(),
        };
        await repository.AddAsync(message, ct);
        await repository.SaveChangesAsync(ct);
        return message;
    }
}
