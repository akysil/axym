# Default to a conventional project layout

Accepted 2026-12-19. Supersedes the path policy and ESLint composition in [ADR 0008](0008-tooling-defaults.md).

Vitest can report full coverage when tests never import an entire module. Include TypeScript under `src/` by default. Projects can [add source directories or replace the scope](../consumption.md#vitest).

The [ESLint factory](../consumption.md#eslint) appends local ignore patterns and flat configs so consumers can extend or reverse defaults without copying them. Limit generated file ignores to the project root so nested source directories with the same names stay visible.
