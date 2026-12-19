# Make the versioned standard self-contained

Accepted 2026-12-19. Supersedes the choice of authority in [ADR 0003](0003-authority.md).

Readers must be able to apply a pinned version without access to another repository. The [conventions](../conventions.md) define the shared rules, including [import groups](../conventions.md#imports-and-barrels) and [declaration order](../conventions.md#declaration-order). The presets implement those rules. Resolve discrepancies through the [change process](../contributing.md#conflicts-and-changes).

Use generic examples. Keep project-specific instructions and extensions in the projects that own them.
