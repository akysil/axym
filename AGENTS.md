# Working in this repository

- Follow [conventions](docs/conventions.md) and [contributing](docs/contributing.md).
- Keep ADRs in [docs/decisions/](docs/decisions/).
- Apply Conventional Commits to individual commits on this repository’s branches too.
- Pass [local verification](README.md#local-verification) before review. Follow the [release procedure](RELEASING.md) for changesets and version PRs.
- Respect the [release constraints](docs/decisions/0001-package.md#release-constraints).
- ESLint requires a default export in `eslint.config.ts`. Remove this [exception](docs/consumption.md#compose-local-settings) when the loader accepts a named export.
