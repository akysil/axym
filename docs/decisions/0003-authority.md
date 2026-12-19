# Give written conventions precedence over implementation patterns

Accepted 2026-12-18. Supersedes [ADR 0002](0002-baseline.md).

Inferring requirements from sampled implementations made incidental patterns mandatory and introduced an unsupported tool exception. The [versioned conventions](../conventions.md) govern shared rules. Keep project-specific extensions and [exceptions](../contributing.md#conflicts-and-changes) local.

Keep the file, export and folder rules intact. Examples of casing and declaration placement impose no extra constraints. The [import groups](../conventions.md#imports-and-barrels) and [declaration order](../conventions.md#declaration-order) make the sorting rules explicit so readers can apply them without inspecting a lint configuration. Apply the barrel rule at each nested boundary regardless of resolver syntax.
