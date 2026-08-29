using OmniFixLabs.Domain.Entities;

namespace OmniFixLabs.Application.Interfaces;

public interface IAdminUserRepository
{
    Task<AdminUser?> GetByEmailAsync(string email, CancellationToken ct = default);
    Task AddAsync(AdminUser user, CancellationToken ct = default);
    Task SaveChangesAsync(CancellationToken ct = default);
}
