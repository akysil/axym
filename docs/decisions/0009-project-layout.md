# Default to a conventional project layout

Accepted 2026-12-19. Supersedes the path policy in [ADR 0008](0008-tooling-defaults.md).

Measuring only modules loaded by tests can report full coverage while missing an entire untested module. Include TypeScript under `src/` by default. Projects with other layouts must [replace the coverage scope](../consumption.md#vitest). Vitest merges arrays additively, so use object spread to replace the include list.

Ignore the generated `coverage/`, `dist/` and `package-lock.json` at the ESLint project root. Restrict the patterns to the root so a source directory with the same name stays visible. Consumers can [reverse each ignore](../consumption.md#eslint) or add their own. Keep application data, compiler inputs and test discovery local.
