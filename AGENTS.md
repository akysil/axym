# Working in this repository

- Follow [conventions](docs/conventions.md), [testing](docs/testing.md) and [contributing](docs/contributing.md).
- Keep ADRs in [docs/decisions/](docs/decisions/).
- Apply Conventional Commits to individual commits on this repository’s branches too.
- Pass [local verification](README.md#local-verification) before review. Follow the [release procedure](RELEASING.md) for changesets and version PRs.
- Respect the [release constraints](docs/decisions/0001-package.md#release-constraints).
- The loaders for `eslint.config.ts`, `fixtures/eslint/config.mjs`, `fixtures/thresholds/vitest.config.ts`, `fixtures/thresholds/override.ts` and `vitest.config.ts` require [default exports](docs/consumption.md#compose-local-settings). Use their discovery names and default exports as local exceptions to [file naming](docs/conventions.md#files-and-names) and [named exports](docs/conventions.md#imports-and-barrels). Remove each exception when the loader accepts a named export from a matching file.
