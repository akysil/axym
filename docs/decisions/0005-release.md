# Separate version preparation from publication

Accepted 2026-12-18. [ADR 0011](0011-version-pr.md) supersedes manual version preparation.

A merge shows a change passed review. It cannot authorize distribution. Use Changesets to collect consumer impact and prepare one version PR for the [whole package](0001-package.md). The repository's Actions token cannot open PRs. Keep version PR creation with maintainers and rehearse it in read-only CI.

Reserve publication for a separate owner dispatch bound to package, version, npm access and commit. Publish the validated archive first so a registry failure creates no GitHub release. The two services cannot update atomically. Recovery must preserve the published version and commit.
