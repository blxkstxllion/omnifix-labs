namespace OmniFixLabs.Domain.Enums;

/// <summary>
/// The minimum content types required by the site's content model (spec §30).
/// Each kind is presented differently on the public site (spec §49) even
/// though they share one storage shape (<see cref="Entities.ContentItem"/>).
/// </summary>
public enum ContentKind
{
    Software = 0,
    Design = 1,
    Cad = 2,
    Audio = 3,
    Publication = 4,
    Resource = 5,
    Technical = 6,
    Engineering = 7,
}
