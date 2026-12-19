# Make the versioned standard self-contained

Accepted 2026-12-19. Supersedes the choice of authority in [ADR 0003](0003-authority.md).

A rule that requires access to another repository cannot travel with a package version. Use the [conventions](../conventions.md), [testing guidance](../testing.md), [contribution rules](../contributing.md) and presets shipped together at the pinned version. Changes in a consuming project do not change the standard.

Use generic examples and keep project-specific instructions local. We anonymized the source references in ADRs 0002 and 0003 so their rationale can travel with the package.
