# Automate version PRs separately from publication

Accepted 2026-12-19. Supersedes the visibility constraint in [ADR 0001](0001-package.md) and manual version preparation in [ADR 0005](0005-release.md).

The repository is public. A GitHub App can open version PRs that trigger CI without granting the default Actions token write access. Only the owner can dispatch and approve publication. After the first release, bind npm access to the protected workflow through OIDC so no permanent npm token is needed.
