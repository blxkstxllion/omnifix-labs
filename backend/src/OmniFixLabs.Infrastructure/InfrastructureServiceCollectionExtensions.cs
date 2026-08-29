using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using OmniFixLabs.Application.Interfaces;
using OmniFixLabs.Application.Services;
using OmniFixLabs.Infrastructure.Auth;
using OmniFixLabs.Infrastructure.Persistence;
using OmniFixLabs.Infrastructure.Repositories;
using OmniFixLabs.Infrastructure.Storage;

namespace OmniFixLabs.Infrastructure;

public static class InfrastructureServiceCollectionExtensions
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddDbContext<OmniFixLabsDbContext>(opts =>
            opts.UseNpgsql(configuration.GetConnectionString("Default")));

        services.Configure<FileStorageOptions>(configuration.GetSection("FileStorage"));
        services.Configure<JwtOptions>(configuration.GetSection("Jwt"));

        services.AddScoped<IContentRepository, ContentRepository>();
        services.AddScoped<ISoftwareReleaseRepository, SoftwareReleaseRepository>();
        services.AddScoped<IMediaAssetRepository, MediaAssetRepository>();
        services.AddScoped<IDownloadEventRepository, DownloadEventRepository>();
        services.AddScoped<IAdminUserRepository, AdminUserRepository>();
        services.AddScoped<IContactMessageRepository, ContactMessageRepository>();

        services.AddSingleton<IFileStorageService, LocalFileStorageService>();
        services.AddSingleton<IPasswordHasher, Pbkdf2PasswordHasher>();
        services.AddScoped<IJwtTokenService, HmacJwtTokenService>();

        services.AddScoped<ContentService>();
        services.AddScoped<AuthService>();
        services.AddScoped<ContactService>();
        services.AddScoped<DownloadTrackingService>();

        return services;
    }
}
