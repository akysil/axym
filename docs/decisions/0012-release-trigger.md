# Authorize publication by merging the version PR

Supersedes the separate publication approval requirements in [ADR 0001](0001-package.md), [ADR 0005](0005-release.md) and [ADR 0011](0011-version-pr.md).

The version PR presents the package version, lockfile and release notes together. Merging it into main authorizes public distribution of that revision. A second approval would repeat the release decision.

Only the repository’s Changesets branch triggers automatic publication. Keep the [isolated archive validation](0010-release-validation.md), main-only npm environment and trusted publishing. Owner dispatch remains available for recovery and manually prepared versions.
