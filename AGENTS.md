# Working in this repository

- Follow [conventions](docs/conventions.md), [testing](docs/testing.md) and [contributing](docs/contributing.md).
- Keep ADRs in [docs/decisions/](docs/decisions/).
- Apply Conventional Commits to individual commits on this repository’s branches too.
- Pass [local verification](README.md#local-verification) before review. Follow the [release procedure](RELEASING.md) for changesets and version PRs.
- Respect the [release constraints](docs/decisions/0001-package.md#release-constraints).
- For root configuration files, follow the [local exception process](docs/contributing.md#conflicts-and-changes) when adopting each tool.
- `fixtures/vitest/vitest.config.ts` follows [Vitest’s default export contract](docs/consumption.md#compose-local-settings) to exercise consumer loading. Remove this [naming and export exception](docs/conventions.md#files-and-names) when the loader accepts named exports.
