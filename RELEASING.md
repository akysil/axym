# Versioning and releases

One version covers the rules, examples and tooling. Judge impact on a compliant consumer, including a consumer that follows only the written rules.

| Bump | Change |
| --- | --- |
| Patch | Clarification or compatible fix |
| Minor | Optional capability, such as a selectable preset |
| Major | Breaks a compliant consumer, including a newly mandatory rule |

## Version PR

Include a changeset with each consumer-facing PR. Run `npx changeset`, choose the bump and write the [consumer impact and migration steps](docs/contributing.md#conflicts-and-changes). Review the generated Markdown. Internal changes need no bump.

From clean, current main with pending changesets, create a dedicated branch. Run:

```sh
npm ci
npm run version:prepare
npm run release:dry-run
```

Changesets consumes pending entries and writes the version and changelog. Preparation synchronizes the npm lockfile. Review those changes together. Commit only the consumed entries, manifest, lockfile and changelog. Push the branch and open a version PR with `gh pr create` using a title such as `chore: prepare v1.2.3`. Regenerate if more entries land before merge.

For a rehearsal, use a disposable checkout and discard the changes. CI does this on PRs and main, including when the version PR has already consumed the entries. Validation checks version consistency, release notes, packed contents and npm's offline publish dry run. It creates no tag or release.

## First release prerequisites

Publication is disabled during bootstrap. Follow [the release constraints](docs/decisions/0001-package.md#release-constraints) and [release decision](docs/decisions/0005-release.md). Before enabling it:

1. Implement the packed fixture gate (`npm run check:consumers`, #12) against the built archive and require it in CI.
2. Record explicit owner approval for the first release under #13, including npm access and intended repository visibility. Only then replace the bootstrap private assertion in `scripts/checkPackage.ts` and set `private` to `false` in a reviewed change. Update the unpublished notices.
3. Restrict the GitHub `npm` environment to main with owner approval. Record verification of both protections under #13. Only then configure `NPM_TOKEN` as an environment secret with the minimum publish scope and lifetime. Never store it as a repository or organization secret.

## Authorization

After the version PR merges, verify the exact main commit, green checks, package identity, MIT license, version, changelog and archive. The owner must manually dispatch **Release** on main and enter `publish @akysil/standards@VERSION public FULL_MAIN_SHA` with the actual version and full commit ID. This authorizes public npm access only. Repository visibility is independent and unchanged. Reruns are disabled by the job condition.

The workflow rejects an existing tag, rehearses publication, checks packed consumers, publishes the validated archive and creates the matching GitHub release and `vVERSION` tag at the authorized commit. Verify the registry integrity against the archive and install the exact version in a clean project.

## Recovery

If npm succeeded but GitHub failed, verify registry integrity and the authorized SHA before completing only the missing GitHub step with owner authorization. Check any existing tag points to that SHA. Never move a tag or republish a version. If the artifact is wrong, prepare a corrected version.
