namespace OmniFixLabs.Domain.Enums;

/// <summary>
/// Draft content is visible only to admins; publishing is always an explicit
/// admin action (spec §38 — nothing, including uploaded executables, goes
/// public automatically).
/// </summary>
public enum ContentStatus
{
    Draft = 0,
    Published = 1,
}
