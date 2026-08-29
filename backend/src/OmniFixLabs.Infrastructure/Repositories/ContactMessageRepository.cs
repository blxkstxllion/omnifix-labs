using Microsoft.EntityFrameworkCore;
using OmniFixLabs.Application.Interfaces;
using OmniFixLabs.Domain.Entities;
using OmniFixLabs.Infrastructure.Persistence;

namespace OmniFixLabs.Infrastructure.Repositories;

public class ContactMessageRepository(OmniFixLabsDbContext db) : IContactMessageRepository
{
    public async Task AddAsync(ContactMessage message, CancellationToken ct = default) =>
        await db.ContactMessages.AddAsync(message, ct);

    public async Task<IReadOnlyList<ContactMessage>> GetRecentAsync(int limit = 50, CancellationToken ct = default) =>
        await db.ContactMessages.OrderByDescending(m => m.SubmittedAt).Take(limit).ToListAsync(ct);

    public Task SaveChangesAsync(CancellationToken ct = default) => db.SaveChangesAsync(ct);
}
