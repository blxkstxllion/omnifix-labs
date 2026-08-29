using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace OmniFixLabs.Infrastructure.Persistence;

/// <summary>Lets `dotnet ef migrations add` run without spinning up the whole Api host / DI container.</summary>
public class DesignTimeDbContextFactory : IDesignTimeDbContextFactory<OmniFixLabsDbContext>
{
    public OmniFixLabsDbContext CreateDbContext(string[] args)
    {
        var connectionString = Environment.GetEnvironmentVariable("OFL_CONNECTION_STRING")
            ?? "Host=localhost;Port=5432;Database=omnifixlabs;Username=postgres;Password=postgres";

        var optionsBuilder = new DbContextOptionsBuilder<OmniFixLabsDbContext>();
        optionsBuilder.UseNpgsql(connectionString);
        return new OmniFixLabsDbContext(optionsBuilder.Options);
    }
}
