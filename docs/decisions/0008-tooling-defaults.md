# Apply shared checks by default

Accepted 2026-12-19. [ADR 0009](0009-project-layout.md) supersedes the path policy and ESLint composition. [ADR 0013](0013-vitest-factory.md) supersedes the Vitest composition.

Listing language presets in each project makes it easy to miss checks when a new file type appears. Export one ESLint configuration and let file patterns select the applicable rules. Combine the [six supported languages](../consumption.md#eslint) without extending the TypeScript rules to JavaScript projects. Keep project ignores and overrides local. A new language or rule that breaks an existing compliant project requires a [major version](../consumption.md#version-policy).

Use explicit Vitest thresholds for each metric. The all-at-once shorthand would take precedence over a local override of a single metric. Focused test runs may cover only part of a project, so allow a [local override](../consumption.md#vitest) for those runs. Leave coverage paths to the project so the standard works across source layouts.

Both tools use [native configuration composition](../consumption.md#compose-local-settings). Each tool remains independently usable.
