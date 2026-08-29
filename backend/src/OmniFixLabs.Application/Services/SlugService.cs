using System.Text.RegularExpressions;

namespace OmniFixLabs.Application.Services;

public static partial class SlugService
{
    public static string Slugify(string title)
    {
        var lowered = title.Trim().ToLowerInvariant();
        var slug = NonAlphaNumeric().Replace(lowered, "-");
        slug = MultipleDashes().Replace(slug, "-").Trim('-');
        return string.IsNullOrEmpty(slug) ? $"item-{DateTime.UtcNow.Ticks}" : slug;
    }

    [GeneratedRegex(@"[^a-z0-9]+")]
    private static partial Regex NonAlphaNumeric();

    [GeneratedRegex(@"-{2,}")]
    private static partial Regex MultipleDashes();
}
