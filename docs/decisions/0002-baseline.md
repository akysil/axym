# Use written conventions as the baseline

Accepted 2026-12-18. Superseded by [ADR 0003](0003-authority.md). Source references anonymized 2026-12-19.

Two sampled implementations agree on unit boundaries. One unit exposes only its entry and keeps a connector internal. Another exposes a step as well. A selective barrel supports both cases. Keep extra file roles local.

Adopt the [common rules](../conventions.md) with these explicit additions and clarifications:

- Allow early folders to prevent role file collisions. Keep responsibilities local. Named exports and entering through the outermost barrel preserve nested boundaries without self-imports. Both sampled units follow this pattern. Treat deep imports that skip an enclosing barrel as violations during migration. Let each resolver dictate path spelling.
- Both samples use camelCase entries and PascalCase models. Neither exports from source tests. Make these conventions explicit and allow tool-mandated filenames and exports for configuration entry points.
- Codify import grouping and key sorting shared by the sampled lint configurations. Add a reading order for declarations, illustrated by the sampled units. Initialization dependencies take priority.
