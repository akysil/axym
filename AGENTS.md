# Working in this repository

- Follow [conventions](docs/conventions.md), [testing](docs/testing.md) and [contributing](docs/contributing.md).
- Keep ADRs in [docs/decisions/](docs/decisions/).
- Apply Conventional Commits to individual commits on this repository’s branches too.
- Pass [local verification](README.md#local-verification) before review. Follow the [release procedure](RELEASING.md) for changesets and version PRs.
- Respect the [release constraints](docs/decisions/0001-package.md#release-constraints).
- Only the planned `./prettier` entry may use a default export outside a barrel as an exception to [named exports](docs/conventions.md#imports-and-barrels) and [file naming](docs/conventions.md#files-and-names). [Direct string references](docs/consumption.md#prettier) must resolve to the options object. Remove this exception if Prettier supports selecting a named export.
