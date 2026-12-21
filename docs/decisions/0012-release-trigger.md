# Start release validation when the version PR merges

Supersedes the mandatory owner dispatch in [ADR 0005](0005-release.md) and [ADR 0011](0011-version-pr.md).

The merged Changesets PR identifies the revision to validate. Requiring the owner to enter its version and commit again adds a manual step before there is an archive to review.

Start validation automatically for the repository’s version branch. Owner approval in the protected `npm` environment authorizes public distribution of the [validated archive](0010-release-validation.md). Keep owner dispatch for recovery and manually prepared versions.
