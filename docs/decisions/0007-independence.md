# Make the versioned standard self-contained

Accepted 2026-12-19. Supersedes the choice of authority in [ADR 0003](0003-authority.md).

Readers must be able to apply a pinned version without access to another repository. The [written conventions](../conventions.md) define the shared rules and take precedence over tooling. The presets automate a subset, including [import grouping](../conventions.md#imports-and-barrels). Resolve discrepancies through the [change process](../contributing.md#conflicts-and-changes).

We anonymized the source references in ADRs 0002 and 0003 to keep their reasoning accessible without changing the original decisions. Use generic examples. Keep project-specific instructions and extensions in the projects that own them.
