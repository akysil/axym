# Default to a conventional project layout

Accepted 2026-12-19. Supersedes the path policy in [ADR 0008](0008-tooling-defaults.md).

Measuring only modules loaded by tests can report full coverage while missing an entire untested module. Include TypeScript under `src/` by default. Projects with other layouts must [replace the coverage scope](../consumption.md#vitest). Vitest merges arrays additively, so use object spread to replace the include list.

The [ESLint factory](../consumption.md#eslint) appends local ignore patterns and flat configs so consumers can extend or reverse defaults without copying them. Limit generated file ignores to the project root so nested source directories with the same names stay visible.
