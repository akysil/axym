# Use written conventions as the baseline

Accepted 2026-12-18. Superseded by [ADR 0003](0003-authority.md).

A unit can expose only its entry or also expose a public step. A selective barrel supports both cases. Keep project-specific file roles local.

Adopt the [common rules](../conventions.md) with these explicit additions and clarifications:

- Allow early folders to prevent role file collisions. Keep responsibilities local. Named exports and entering through the outermost barrel preserve nested boundaries without self-imports. Treat deep imports that skip an enclosing barrel as violations during migration. Let each resolver dictate path spelling.
- Require camelCase entries and PascalCase models. Forbid exports from source tests. Allow tool-mandated filenames and exports for configuration entry points.
- Codify import grouping and key sorting from existing lint configurations. Add a reading order for declarations. Initialization dependencies take priority.
