# Export the Vitest defaults as a factory

Accepted 2026-12-24. Supersedes the Vitest composition in [ADR 0008](0008-tooling-defaults.md).

With a plain object, each project had to import `mergeConfig` or spread nested settings to change a default. Export a function that [accepts local overrides](../consumption.md#vitest), as the [ESLint factory](0009-project-layout.md) does.

`mergeConfig` appends arrays, so overrides alone cannot narrow the coverage scope. Take the scope as a separate option that replaces the default.
