# Pin guidance with tooling

Accepted 2026-12-18. [ADR 0014](0014-installed-docs.md) supersedes the tag fallback.

A branch reference can change rules under an unchanged lockfile. A copied guide can drift from the installed version. Use the [installed Markdown and matching tag](../consumption.md#agent-instructions) so one reviewed upgrade changes both tooling and guidance.

Leave agent entry points and extensions in each project. The tag fallback requires repository access while private.
