# Validate the release archive before publication

Accepted 2026-12-19. Replaces the first publication check in [ADR 0001](0001-package.md#release-constraints) and supersedes [ADR 0006](0006-validation.md).

Require a successful release rehearsal before first publication. Check the package contents and public export paths together. A file can ship without being reachable through its documented subpath.

Dependency installation and build scripts can change runner state. Build with locked dependencies in a read-only job and save the archive and release notes as an immutable artifact. A fresh protected runner retrieves the artifact by ID and verifies its digest before publication.
