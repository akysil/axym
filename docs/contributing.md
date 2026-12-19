# Contributing

Branches are `type/issue-slug` with a [Conventional Commits](https://www.conventionalcommits.org/) type, e.g. `feat/5-render`, or `type/slug` without an issue. PR titles are Conventional Commits subjects. Squash merges keep them as commit subjects.

## Before review

- Check the diff against the acceptance criteria, [conventions](conventions.md) and [testing rules](testing.md).
- Keep each unit's `README.md` true in the same PR as the code. Describe what is.
- Record why a hard-to-reverse choice was made in an architecture decision record (ADR). Edit it until implemented, then supersede it with a new ADR.
- Run the repository's required checks on the revision under review. They must pass. Summarize the change, consequential decisions and verification results in the PR. Identify any unverified claims.

## Reviewing

Trace the change from a caller's perspective. Report each actionable finding with severity, file and line where applicable, evidence, practical impact and a concrete correction. Cite the rule, failing case or reproduction that supports it. Separate optional suggestions from required fixes.

Resolve findings with a correction and renewed verification or explain with evidence why no change is warranted. Reviewers check the resulting diff.

## Conflicts and changes

Apply the [documented rule](conventions.md#fundamentals) when existing code differs. An existing violation sets no precedent. Keep unrelated cleanup separate.

For a project exception, propose the narrowest local deviation in a reviewed change. Cite the pinned rule, constraint, affected paths, rationale and condition for removal. Follow the rule until the exception is accepted under local policy. Keep project commands, permissions and workflow exceptions local.

For a change to this standard, show the use case and effect on previously compliant consumers. In the same PR:

- Update the rule, affected tooling, tests and examples.
- Keep the rationale with the rule, following the [ADR guidance](#before-review) for hard-to-reverse choices.
- For each consumer-facing change, supply a changelog entry describing the impact. Include any migration steps from the released version. Show the old and new forms for breaking changes.
