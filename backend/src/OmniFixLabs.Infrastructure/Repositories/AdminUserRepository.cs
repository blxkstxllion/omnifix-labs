using Microsoft.EntityFrameworkCore;
using OmniFixLabs.Application.Interfaces;
using OmniFixLabs.Domain.Entities;
using OmniFixLabs.Infrastructure.Persistence;

namespace OmniFixLabs.Infrastructure.Repositories;

public class AdminUserRepository(OmniFixLabsDbContext db) : IAdminUserRepository
{
    public Task<AdminUser?> GetByEmailAsync(string email, CancellationToken ct = default) =>
        db.AdminUsers.FirstOrDefaultAsync(u => u.Email == email, ct);

    public async Task AddAsync(AdminUser user, CancellationToken ct = default) =>
        await db.AdminUsers.AddAsync(user, ct);

    public Task SaveChangesAsync(CancellationToken ct = default) => db.SaveChangesAsync(ct);
}
