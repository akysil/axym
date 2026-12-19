# Isolate consumer validation from release credentials

Accepted 2026-12-19. Extends [ADR 0005](0005-release.md).

Packed consumers resolve dependencies independently of the repository lockfile. Running those tools on the release runner could leave changes that affect later steps with credentials. An archive checksum alone cannot protect runner state.

Build with locked dependencies in a read-only job. Save the archive and notes as an immutable artifact before running the isolated consumers. Require that job to pass. Use a fresh protected runner to retrieve the saved artifact by ID and verify its digest. Keep dependency installation and fixture execution out of the protected job.
