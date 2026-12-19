# Working in this repository

- Follow [conventions](docs/conventions.md), [testing](docs/testing.md) and [contributing](docs/contributing.md).
- Keep ADRs in [docs/decisions/](docs/decisions/).
- Apply Conventional Commits to individual commits on this repository’s branches too.
- Pass [local verification](README.md#local-verification) before review. Follow the [release procedure](RELEASING.md) for changesets and version PRs.
- Respect the [release constraints](docs/decisions/0001-package.md#release-constraints).
- ESLint and Vitest require default exports in `eslint.config.ts`, `vitest.config.ts`, `fixtures/vitest.config.ts` and `fixtures/thresholds/vitest.config.ts`. Use their discovery names. The CLI fixtures also load `fixtures/eslint/config.mjs` and `fixtures/thresholds/override.ts` through `--config`. Remove each [exception](docs/consumption.md#compose-local-settings) when the loader accepts a named export from a matching file.
