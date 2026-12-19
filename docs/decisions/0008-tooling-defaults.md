# Apply shared checks by default

Accepted 2026-12-19

Listing language presets in each project makes it easy to miss checks when a new file type appears. Export one ESLint configuration and let file patterns select the applicable rules. Keep project ignores and overrides local.

Use explicit Vitest thresholds for each metric. The all-at-once shorthand would take precedence over a local override of a single metric. Leave coverage paths to the project so the standard works across source layouts.

Both tools use [native configuration composition](../consumption.md#compose-local-settings). Each tool remains independently usable.
