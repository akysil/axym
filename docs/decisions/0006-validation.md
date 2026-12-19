# Isolate package preparation from release credentials

Accepted 2026-12-19. Extends [ADR 0005](0005-release.md).

Dependency installation and build scripts can change runner state. Build with locked dependencies in a read-only job and save the archive and release notes as an immutable artifact. A fresh protected runner retrieves the artifact by ID and verifies its digest before publication.
