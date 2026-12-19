# Preserve the written baseline

Accepted 2026-12-18. Supersedes [ADR 0002](0002-baseline.md). Source references anonymized 2026-12-19. [ADR 0007](0007-independence.md) supersedes the choice of authority.

Inferring requirements from two implementations made coincidental patterns mandatory and introduced an unsupported tool exception. Use the written conventions from one pinned reference as the baseline. Validate applicability against other implementations without changing those rules. Keep project-specific roles local.

Keep the file, export and folder rules intact. ADR 0002's sampled files illustrate casing and declaration placement. They create no extra constraints. Derive import groups and sorting from the reference lint configuration. Apply the barrel rule at each nested boundary regardless of resolver syntax.
