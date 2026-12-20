# Releasing dogm

## Version PR

Run `npx changeset` for [consumer-facing changes](docs/consumption.md#version-policy). Build, then format the entry with `npm run lint -- --fix`. On pushes to main, **Version PR** collects pending entries into one PR. Review the version, lockfile and changelog together. Merging never publishes.

Install the release GitHub App with write access to contents and pull requests. Set the repository secret `RELEASE_APP_PRIVATE_KEY`, then set the variable `RELEASE_APP_CLIENT_ID` to enable automation.

For manual preparation, run these commands on a branch from current main. For a rehearsal, use a disposable checkout and discard the changes.

```sh
npm ci
npm run version:prepare
npm run release:dry-run
```

## First publication

1. Verify the `npm` environment permits only main and requires owner approval. The owner must be able to approve their own dispatch.
2. Record explicit owner authorization for public npm access and confirm repository visibility in #13. Only then set `private` to `false`, update the assertion in `scripts/checkPackage.ts` and remove unpublished notices in a reviewed change.
3. For the first publication only, use a short-lived [granular token for CI](https://docs.npmjs.com/using-private-packages-in-a-ci-cd-workflow/#continuous-deployment) as `NPM_TOKEN` in the protected environment. Revoke it and delete the secret after publication.
4. Before the next release, configure [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/#for-github-actions) for `akysil/standard`, workflow `release.yml`, environment `npm`. Allow direct publishing. Publish [within two days of setup](https://docs.npmjs.com/trusted-publishers/#trusted-publisher-configuration-expiry).

## Publish

Check the version, MIT license, changelog, archive and green CI at the exact main commit. As owner, dispatch **Release** on main with `publish dogm@VERSION public FULL_MAIN_SHA`. Review the [validated archive](docs/decisions/0010-release-validation.md) before approving deployment. The workflow publishes it with provenance, then creates the matching GitHub release and tag.

Compare registry integrity with the archive. Install the exact version in a clean project and verify the exports and documentation.

If only GitHub failed, verify npm integrity and the authorized commit before completing the missing GitHub step with owner approval. Never move a tag or republish a version.
