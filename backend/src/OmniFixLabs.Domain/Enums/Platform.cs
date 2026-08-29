namespace OmniFixLabs.Domain.Enums;

public enum Platform
{
    Windows = 0,
    MacOS = 1,
    Linux = 2,
    Web = 3,
}

public enum CpuArchitecture
{
    X64 = 0,
    Arm64 = 1,
}

public enum SoftwareStatus
{
    Active = 0,
    Beta = 1,
    Archived = 2,
}

public enum AdminRole
{
    Admin = 0,
}

public enum ContactMessageStatus
{
    New = 0,
    Read = 1,
}
