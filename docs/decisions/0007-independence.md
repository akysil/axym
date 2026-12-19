# Make the versioned standard self-contained

Accepted 2026-12-19. Supersedes [ADR 0003](0003-authority.md).

A rule that requires access to another repository cannot travel with a package version. Use the [conventions](../conventions.md), [testing guidance](../testing.md), [contribution rules](../contributing.md) and presets shipped together at the pinned version. The conventions specify [import grouping](../conventions.md#imports-and-barrels) and [declaration order](../conventions.md#declaration-order). Changes in a consuming project do not change the standard.

Use generic examples and keep project-specific instructions local.
