using OmniFixLabs.Domain.Entities;

namespace OmniFixLabs.Application.Interfaces;

public interface IContactMessageRepository
{
    Task AddAsync(ContactMessage message, CancellationToken ct = default);
    Task<IReadOnlyList<ContactMessage>> GetRecentAsync(int limit = 50, CancellationToken ct = default);
    Task SaveChangesAsync(CancellationToken ct = default);
}
