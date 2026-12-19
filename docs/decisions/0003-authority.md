# Preserve ParserBench's written standard

Accepted 2026-12-18. Supersedes [ADR 0002](0002-baseline.md).

Inferring requirements from two implementations made coincidental patterns mandatory and introduced an unsupported tool exception. Use [ParserBench's written rules](https://github.com/akysil/parserbench/blob/99a77676977db73277434ad3ac84da98086697a0/docs/conventions.md) as the authoritative baseline. Validate applicability against a second project without changing those rules. a second project's `PROMPT.md` role remains local.

Keep the file, export and folder rules intact. ADR 0002's sampled files illustrate casing and declaration placement. They create no extra constraints. Derive import groups and sorting from [ParserBench's configured rules](https://github.com/akysil/parserbench/blob/99a77676977db73277434ad3ac84da98086697a0/eslintConfig/typescriptConfig.tsx). Apply the barrel rule at each nested boundary regardless of resolver syntax.
