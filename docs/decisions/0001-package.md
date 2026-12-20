# Ship one version of the standard

Accepted 2026-12-18. [ADR 0011](0011-version-pr.md) supersedes the repository visibility constraint. [PR #48](https://github.com/akysil/dogm/pull/48) ends package bootstrap. Publication still requires owner approval.

Separate documentation and configuration packages could drift. Ship Markdown and future tooling together as one MIT-licensed package, `dogm`. Include decision records so the rationale travels with the rules. Use explicit subpaths so consumers can select tools independently while pinning one version. This couples upgrades and keeps guidance accessible without a generator or hosted site.

Keep runtime choices, operational policy and project extensions with each consumer. Defer a CLI, custom configuration language and framework packages until a concrete need emerges.

## Release constraints

Keep the repository private. Publication and visibility changes each require explicit owner authorization. Neither CI success nor a merge grants either permission. Keep npm's private flag set during bootstrap. See [ADR 0010](0010-release-validation.md) for the current validation requirement.
