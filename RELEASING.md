# Releasing axym

## Version PR

Run `npx changeset` for [consumer-facing changes](docs/consumption.md#version-policy). Build, then format the entry with `npm run lint -- --fix`. On pushes to main, **Version PR** collects pending entries into one PR. Review the version, lockfile, changelog, MIT license and CI results before merging. Merging the version PR [authorizes public npm publication](docs/decisions/0012-release-trigger.md).

Install the release GitHub App with write access to contents and pull requests. Set the repository secret `RELEASE_APP_PRIVATE_KEY`, then set the variable `RELEASE_APP_CLIENT_ID` to enable automation.

For manual preparation, run these commands on a branch from current main. For a rehearsal, use a disposable checkout and discard the changes.

```sh
npm ci
npm run version:prepare
npm run release:dry-run
```

## Publishing setup

Restrict the GitHub `npm` environment to the `main` branch with no required reviewers. Configure [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/#for-github-actions) for `akysil/axym`, workflow `release.yml`, environment `npm`. Allow direct publishing. Remove any bootstrap `NPM_TOKEN` and revoke it.

## Publish

On a push to `main` that changes `package.json`, [Release](.github/workflows/release.yml) verifies that the pushed commit merged this repository’s `changeset-release/main` PR. This keeps deployment on the branch allowed by the `npm` environment. It publishes the [validated archive](docs/decisions/0010-release-validation.md) with provenance, then creates the matching GitHub release and tag.

Compare registry integrity with the archive. Install the exact version in a clean project and verify the exports and documentation.

## Recovery

For a manually prepared version or a failure before publication, first confirm the version is unpublished and no deployment is pending. As owner, dispatch **Release** on main with `publish axym@VERSION public FULL_MAIN_SHA`. This authorizes immediate publication after validation.

If only GitHub failed, verify npm integrity and the authorized commit before completing the missing GitHub step with owner approval. Never move a tag or republish a version.
