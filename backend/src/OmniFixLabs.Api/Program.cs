using System.Text.Json.Serialization;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Diagnostics.HealthChecks;
using Microsoft.AspNetCore.RateLimiting;
using OmniFixLabs.Api.Auth;
using OmniFixLabs.Api.Seed;
using OmniFixLabs.Infrastructure;
using OmniFixLabs.Infrastructure.Persistence;

var builder = WebApplication.CreateBuilder(args);

// ---- Services -------------------------------------------------------------

builder.Services.AddInfrastructure(builder.Configuration);

// /health/live: process is up, no dependency checks - what the Docker HEALTHCHECK and a
// load balancer's liveness probe should hit. /health/ready: additionally confirms the
// database is actually reachable - what a readiness probe (safe to route traffic) should hit.
builder.Services.AddHealthChecks()
    .AddDbContextCheck<OmniFixLabsDbContext>("database", tags: ["ready"]);
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
    });
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new Microsoft.OpenApi.Models.OpenApiInfo
    {
        Title = "Omni Fix Labs API",
        Version = "v1",
        Description = "Content, releases, media, downloads, auth, contact and search for omnifixlabs.dev (spec §31).",
    });
    options.AddSecurityDefinition("Bearer", new Microsoft.OpenApi.Models.OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = Microsoft.OpenApi.Models.SecuritySchemeType.ApiKey,
        Scheme = "Bearer",
        BearerFormat = "JWT",
        In = Microsoft.OpenApi.Models.ParameterLocation.Header,
        Description = "Paste the token returned by POST /api/auth/login as: {token}",
    });
    options.AddSecurityRequirement(new Microsoft.OpenApi.Models.OpenApiSecurityRequirement
    {
        {
            new Microsoft.OpenApi.Models.OpenApiSecurityScheme
            {
                Reference = new Microsoft.OpenApi.Models.OpenApiReference { Type = Microsoft.OpenApi.Models.ReferenceType.SecurityScheme, Id = "Bearer" },
            },
            Array.Empty<string>()
        },
    });
});

// Hand-rolled bearer-token scheme (see ApiTokenAuthenticationHandler / JwtCodec) —
// deliberately avoids the JwtBearer package; see comments there for why.
builder.Services
    .AddAuthentication(ApiTokenAuthenticationSchemeOptions.SchemeName)
    .AddScheme<ApiTokenAuthenticationSchemeOptions, ApiTokenAuthenticationHandler>(
        ApiTokenAuthenticationSchemeOptions.SchemeName, _ => { });
builder.Services.AddAuthorization();

// Rate limiting for the two endpoints that are attacker-facing regardless of auth
// state (spec §37): login (credential guessing) and the public contact form (spam).
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;

    options.AddFixedWindowLimiter("auth", opts =>
    {
        opts.PermitLimit = 5;
        opts.Window = TimeSpan.FromMinutes(1);
        opts.QueueLimit = 0;
    });

    options.AddFixedWindowLimiter("contact", opts =>
    {
        opts.PermitLimit = 3;
        opts.Window = TimeSpan.FromMinutes(1);
        opts.QueueLimit = 0;
    });
});

var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? [];
builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
    {
        if (allowedOrigins.Length > 0)
            policy.WithOrigins(allowedOrigins).AllowAnyHeader().AllowAnyMethod();
    });
});

var app = builder.Build();

// ---- Pipeline ---------------------------------------------------------------

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
else
{
    app.UseHttpsRedirection();
}

app.UseCors("Frontend");
app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();
app.MapHealthChecks("/health/live", new HealthCheckOptions { Predicate = _ => false });
app.MapHealthChecks("/health/ready", new HealthCheckOptions { Predicate = check => check.Tags.Contains("ready") });

await DbSeeder.SeedAsync(app.Services, app.Configuration, app.Logger, app.Lifetime.ApplicationStopping);

app.Run();
